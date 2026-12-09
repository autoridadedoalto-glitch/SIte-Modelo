import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Bath, BedDouble, CarFront, ChevronLeft, ChevronRight, DoorOpen, MapPin, Maximize2 } from "lucide-react";

import { supabase } from "@/lib/supabase";
import { trackSiteVisit } from "@/lib/site-analytics";

export const Route = createFileRoute("/imovel/$id")({
  component: PropertyDetailPage,
});

function cleanRichText(value:string){return value.replace(/<(script|style|iframe|object|svg|math)[^>]*>[\s\S]*?<\/\1>/gi,"").replace(/<\/?div\b[^>]*>/gi,match=>match.startsWith("</")?"</p>":"<p>").replace(/<\/?(?!\/?(?:p|br|strong|b|em|i|u|ul|ol|li|h2|h3|blockquote)\b)[^>]*>/gi,"").replace(/<(p|br|strong|b|em|i|u|ul|ol|li|h2|h3|blockquote)\b[^>]*>/gi,"<$1>").replace(/<\/(p|br|strong|b|em|i|u|ul|ol|li|h2|h3|blockquote)\s*>/gi,"</$1>");}

function PropertyDetailPage() {
  const { id } = Route.useParams();
  const [realProperty, setRealProperty] = useState<any>(null);
  const [realPhotos, setRealPhotos] = useState<string[]>([]);
  const [relatedProperties, setRelatedProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [contactPhone, setContactPhone] = useState("5521971001418");
  const [contactName, setContactName] = useState("Luciano");
  useEffect(() => { void supabase.from("site_settings").select("key,value").in("key", ["whatsapp_phone","contact_name"]).then(({data}) => { const values = Object.fromEntries((data || []).map((item:any) => [item.key,item.value])); if (values.whatsapp_phone) setContactPhone(String(values.whatsapp_phone)); if (values.contact_name) setContactName(String(values.contact_name)); }); }, []);
  useEffect(() => trackSiteVisit({ pagePath: window.location.pathname, propertyId: id }), [id]);

  useEffect(() => {
    let active = true;
    async function loadProperty() {
      try {
        const { data, error } = await supabase.from("properties")
          .select("id,city_id,neighborhood_id,title,property_type,price,accepts_bank_financing,bedrooms,suites,bathrooms,parking_spots,area_m2,description,condominium_description,address,cities(name),neighborhoods(name),property_photos(storage_path,display_order,is_cover)")
          .eq("id", id).eq("status", "published").maybeSingle();
        if (!active) return;
        if (error) { console.error("Erro ao carregar imóvel:", error); return; }
        if (!data) return;
        try {
          let sessionId = sessionStorage.getItem("ibd_analytics_session");
          if (!sessionId) { sessionId = crypto.randomUUID(); sessionStorage.setItem("ibd_analytics_session", sessionId); }
          void supabase.rpc("record_property_view", { p_property_id: data.id, p_session_id: sessionId });
        } catch { /* analytics must not block the property page */ }
        const photos = [...(data.property_photos || [])].sort((a:any,b:any) =>
          Number(b.is_cover) - Number(a.is_cover) || Number(a.display_order) - Number(b.display_order)
        ).map((photo:any) => supabase.storage.from("property-images").getPublicUrl(photo.storage_path).data.publicUrl).filter(Boolean);
        setRealPhotos(photos);
        const cityRelation = Array.isArray(data.cities) ? data.cities[0] : data.cities;
        const neighborhoodRelation = Array.isArray(data.neighborhoods) ? data.neighborhoods[0] : data.neighborhoods;
        setRealProperty({
          id: data.id, title: data.title, type: data.property_type,
          acceptsBankFinancing: data.accepts_bank_financing === true,
          price: Number(data.price).toLocaleString("pt-BR", {style:"currency",currency:"BRL"}),
          bedrooms: data.bedrooms, suites: data.suites, bathrooms: data.bathrooms,
          parkingSpots: data.parking_spots, area: Number(data.area_m2),
          description: data.description, condominiumDescription: data.condominium_description || "", city: cityRelation?.name || "",
          neighborhood: neighborhoodRelation?.name || "", address: data.address,
        });
        const relatedSelect = "id,title,property_type,price,area_m2,city_id,neighborhood_id,cities(name),neighborhoods(name),property_photos(storage_path,display_order,is_cover)";
        const { data: sameNeighborhood } = await supabase.from("properties")
          .select(relatedSelect).eq("status", "published")
          .eq("neighborhood_id", data.neighborhood_id).neq("id", data.id)
          .order("created_at", { ascending: false }).limit(4);
        let related = sameNeighborhood || [];
        if (related.length < 4) {
          const excludedIds = [data.id, ...related.map((item: any) => item.id)];
          const { data: sameCity } = await supabase.from("properties")
            .select(relatedSelect).eq("status", "published")
            .eq("city_id", data.city_id).not("id", "in", `(${excludedIds.join(",")})`)
            .order("created_at", { ascending: false }).limit(4 - related.length);
          related = [...related, ...(sameCity || [])];
        }
        if (!active) return;
        setRelatedProperties(related.map((item: any) => {
          const cover = [...(item.property_photos || [])].sort((a: any, b: any) =>
            Number(b.is_cover) - Number(a.is_cover) || Number(a.display_order) - Number(b.display_order)
          )[0];
          const image = cover?.storage_path
            ? supabase.storage.from("property-images").getPublicUrl(cover.storage_path).data.publicUrl
            : "";
          return {
            id: item.id, title: item.title, type: item.property_type,
            price: Number(item.price).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
            area: Number(item.area_m2), city: item.cities?.name || "",
            neighborhood: item.neighborhoods?.name || "", image,
          };
        }));
      } catch (error) {
        console.error("Falha inesperada ao carregar imóvel:", error);
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadProperty();
    return () => { active = false; };
  }, [id]);

  const property = realProperty;
  const photos = realPhotos;
  const [activePhoto, setActivePhoto] = useState(0);

  if (loading) return <main className="property-detail-page"><div className="property-detail-not-found">Carregando imóvel...</div></main>;

  if (!property) {
    return (
      <main className="property-detail-page">
        <div className="property-detail-not-found">
          <h1>Imóvel não encontrado</h1>
          <Link to="/" className="property-back-link"><ArrowLeft /> Voltar à busca</Link>
        </div>
      </main>
    );
  }

  const changePhoto = (direction: number) => {
    if (photos.length < 2) return;
    setActivePhoto((current) => (current + direction + photos.length) % photos.length);
  };

  return (
    <main className="property-detail-page">
      <header className="property-detail-topbar">
        <Link to="/" className="property-detail-brand" aria-label="Imóveis de Boa - página inicial">
          <img src="/images/logo-imoveis-de-boa.svg" alt="Imóveis de Boa" />
        </Link>
        <Link to="/" className="property-back-link"><ArrowLeft /> Voltar aos resultados</Link>
      </header>

      <div className="property-detail-container">
        <section className="property-detail-gallery" aria-label="Galeria de fotos do imóvel">
          <div className="property-detail-featured">
            {photos.length > 0 ? <img src={photos[Math.min(activePhoto, photos.length - 1)]} alt={`Foto ${activePhoto + 1} de ${property.title}`} /> : <div className="property-no-image">Este anúncio ainda não possui fotos cadastradas.</div>}
            {photos.length > 1 && <button type="button" className="property-detail-arrow previous" onClick={() => changePhoto(-1)} aria-label="Foto anterior"><ChevronLeft /></button>}
            {photos.length > 1 && <button type="button" className="property-detail-arrow next" onClick={() => changePhoto(1)} aria-label="Próxima foto"><ChevronRight /></button>}
            {photos.length > 0 && <span className="property-detail-photo-count">{activePhoto + 1} de {photos.length}</span>}
          </div>
          {photos.length > 1 && <div className="property-detail-thumbnails">
            {photos.map((photo, index) => (
              <button type="button" key={index} className={activePhoto === index ? "active" : ""} onClick={() => setActivePhoto(index)} aria-label={`Abrir foto ${index + 1}`}>
                <img src={photo} alt={`Miniatura ${index + 1}`} />
              </button>
            ))}
          </div>}
        </section>

        <section className="property-detail-content-grid">
          <div className="property-detail-main-column">
            <div className="property-detail-heading">
              <div>
                <p className="property-detail-eyebrow">{property.type} · Imóvel publicado</p>
                <strong className="property-detail-price">{property.price}</strong>
                <p className={`property-financing-label ${property.acceptsBankFinancing ? "" : "property-financing-label--no"}`}>
                  {property.acceptsBankFinancing ? "Aceita financiamento bancário" : "Não aceita financiamento bancário"}
                </p>
                <h1>{property.title}</h1>
                <p className="property-detail-location"><MapPin /> {property.neighborhood}, {property.city}</p>
              </div>
            </div>

            <div className="property-detail-description">
              <h2>Sobre este imóvel</h2>
              <div className="property-rich-description" dangerouslySetInnerHTML={{ __html: cleanRichText(property.description || "") }} />
              <p className="property-detail-disclaimer"></p>
              <a
                className="property-whatsapp-cta"
                href={`https://wa.me/${contactPhone}?text=${encodeURIComponent(`Olá, ${contactName}! Tenho interesse neste imóvel: ${property.title}. Localização: ${property.neighborhood}, ${property.city}. Valor anunciado: ${property.price}. Gostaria de receber mais informações. Link do imóvel: ${window.location.href}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Falar pelo WhatsApp sobre ${property.title}`}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.52 3.48A11.8 11.8 0 0 0 12.13 0C5.62 0 .32 5.3.32 11.81c0 2.08.54 4.1 1.57 5.88L.22 24l6.47-1.7a11.8 11.8 0 0 0 5.44 1.33h.01c6.51 0 11.81-5.3 11.81-11.81 0-3.16-1.23-6.13-3.43-8.34ZM12.14 21.6h-.01a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.84 1.01 1.02-3.74-.24-.38a9.78 9.78 0 0 1-1.5-5.1c0-5.42 4.41-9.83 9.84-9.83a9.77 9.77 0 0 1 6.96 2.89 9.77 9.77 0 0 1 2.88 6.97c0 5.42-4.41 9.83-9.83 9.83Zm5.39-7.36c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.48.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
                </svg>
                Falar com corretor sobre esse imóvel
              </a>
            </div>
          </div>

          <div className="property-detail-sidebar-column">
          <aside className="property-detail-highlights">
            <h2>Características do imóvel</h2>
            <div><BedDouble /><span>{property.bedrooms} quartos</span></div>
            <div><DoorOpen /><span>{property.suites} {property.suites === 1 ? "suíte" : "suítes"}</span></div>
            <div><Bath /><span>{property.bathrooms} {property.bathrooms === 1 ? "banheiro" : "banheiros"}</span></div>
            <div><CarFront /><span>{property.parkingSpots} {property.parkingSpots === 1 ? "vaga" : "vagas"}</span></div>
            <div><Maximize2 /><span>{property.area} m² de área</span></div>
            <div><MapPin /><span>{property.neighborhood}, {property.city}</span></div>
          </aside>
          {["Casa em condomínio", "Apartamento"].includes(property.type) && property.condominiumDescription?.trim() && <aside className="property-detail-highlights property-condominium-highlights" style={{ marginTop: "24px" }}><h2>Itens do condomínio</h2><div className="property-rich-description" dangerouslySetInnerHTML={{ __html: cleanRichText(property.condominiumDescription) }} /></aside>}
            <div className="property-map-preview">
              <iframe
                title={`Prévia da localização aproximada em ${property.neighborhood}, ${property.city}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent([property.address, property.neighborhood, property.city].filter(Boolean).join(", "))}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <span className="property-map-caption">{property.address ? `${property.address} · ` : ""}Localização do imóvel</span>
            </div>
          </div>
        </section>
      </div>
      {relatedProperties.length > 0 && (
        <section className="property-related-section" aria-label="Imóveis relacionados">
          <div className="property-related-inner">
            <p className="property-related-eyebrow">Continue explorando</p>
            <h2>Imóveis semelhantes</h2>
            <p className="property-related-intro">Confira outras opções neste bairro e região.</p>
            <div className="property-related-grid">
              {relatedProperties.map((item) => (
                <Link to="/imovel/$id" params={{ id: String(item.id) }} className="property-related-card" key={item.id}>
                  <div className="property-related-image">
                    {item.image ? <img src={item.image} alt={item.title} loading="lazy" /> : <span>Foto não cadastrada</span>}
                  </div>
                  <div className="property-related-content">
                    <span className="property-related-location">{item.neighborhood}, {item.city}</span>
                    <strong>{item.price}</strong>
                    <span className="property-related-title">{item.title}</span>
                    <span className="property-related-more">Ver imóvel <span aria-hidden="true">→</span></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <div className="property-detail-footer-action">
        <button
          type="button"
          className="property-back-link property-back-button"
          onClick={() => {
            if (window.history.length > 1) window.history.back();
            else window.location.assign("/");
          }}
        >
          <ArrowLeft /> Voltar à página anterior
        </button>
      </div>
    </main>
  );
}
