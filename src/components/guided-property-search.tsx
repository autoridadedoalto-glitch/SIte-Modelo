import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building,
  Building2,
  Check,
  House,
  KeyRound,
  LandPlot,
  MapPin,
  Search,
  Store,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";

type Transaction = "Comprar" | "Alugar";
type PropertyType = "Casa" | "Apartamento" | "Cobertura" | "Terreno" | "Comercial";

type SearchAnswers = {
  city: string;
  neighborhood: string;
  transaction: Transaction | "";
  propertyType: PropertyType | "";
};

const initialAnswers: SearchAnswers = {
  city: "",
  neighborhood: "",
  transaction: "",
  propertyType: "",
};

const transactionOptions: Array<{
  value: Transaction;
  description: string;
  icon: typeof KeyRound;
}> = [
  {
    value: "Comprar",
    description: "Para encontrar um espaço que seja seu",
    icon: KeyRound,
  },
  {
    value: "Alugar",
    description: "Para viver um novo momento com flexibilidade",
    icon: House,
  },
];

const propertyTypeOptions: Array<{
  value: PropertyType;
  icon: typeof House;
}> = [
  { value: "Casa", icon: House },
  { value: "Apartamento", icon: Building2 },
  { value: "Cobertura", icon: Building },
  { value: "Terreno", icon: LandPlot },
  { value: "Comercial", icon: Store },
];

export function GuidedPropertySearch() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<SearchAnswers>(initialAnswers);
  const [errors, setErrors] = useState<{ city?: string; neighborhood?: string }>({});
  const questionRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step > 0) questionRef.current?.focus();
  }, [step]);

  function handleLocationSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const city = answers.city.trim();
    const neighborhood = answers.neighborhood.trim();
    const nextErrors: { city?: string; neighborhood?: string } = {};

    if (!city) nextErrors.city = "Informe a cidade para continuar.";
    if (!neighborhood) nextErrors.neighborhood = "Informe o bairro para continuar.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setAnswers((current) => ({ ...current, city, neighborhood }));
    setStep(1);
  }

  function updateLocation(field: "city" | "neighborhood", value: string) {
    setAnswers((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function selectTransaction(transaction: Transaction) {
    setAnswers((current) => ({ ...current, transaction }));
    setStep(2);
  }

  function selectPropertyType(propertyType: PropertyType) {
    setAnswers((current) => ({ ...current, propertyType }));
    setStep(3);
  }

  const progressValue = step === 3 ? 100 : ((step + 1) / 3) * 100;
  const progressLabel =
    step === 0
      ? "Só o essencial para começar"
      : step === 3
        ? "Preferências reunidas"
        : "Uma escolha de cada vez";

  return (
    <section className="search-card" aria-label="Busca guiada de imóveis">
      <div className="search-progress-copy">
        <span>{step === 3 ? "Busca configurada" : `Etapa ${step + 1} de 3`}</span>
        <span>{progressLabel}</span>
      </div>
      <Progress
        className="search-progress"
        value={progressValue}
        aria-label={`Progresso da busca: ${Math.round(progressValue)}%`}
      />

      {step > 0 && (
        <Button
          type="button"
          variant="ghost"
          className="search-back-button"
          onClick={() => setStep((current) => Math.max(0, current - 1))}
        >
          <ArrowLeft aria-hidden="true" />
          Voltar
        </Button>
      )}

      <div className="search-step" key={step}>
        {step === 0 && (
          <form onSubmit={handleLocationSubmit} noValidate>
            <div className="search-step-heading">
              <span className="search-icon" aria-hidden="true">
                <MapPin />
              </span>
              <div>
                <p className="search-eyebrow">Comece pelo lugar</p>
                <h2>Onde você quer estar?</h2>
              </div>
            </div>

            <div className="search-fields">
              <div className="search-field">
                <Label htmlFor="city">CIDADE</Label>
                <Input
                  id="city"
                  name="city"
                  className="search-input"
                  value={answers.city}
                  onChange={(event) => updateLocation("city", event.target.value)}
                  placeholder="Digite a cidade"
                  autoComplete="address-level2"
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? "city-error" : undefined}
                  autoFocus
                />
                {errors.city && (
                  <p className="search-error" id="city-error" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>

              <div className="search-field">
                <Label htmlFor="neighborhood">BAIRRO</Label>
                <Input
                  id="neighborhood"
                  name="neighborhood"
                  className="search-input"
                  value={answers.neighborhood}
                  onChange={(event) => updateLocation("neighborhood", event.target.value)}
                  placeholder="Digite o bairro"
                  autoComplete="address-level3"
                  aria-invalid={Boolean(errors.neighborhood)}
                  aria-describedby={errors.neighborhood ? "neighborhood-error" : undefined}
                />
                {errors.neighborhood && (
                  <p className="search-error" id="neighborhood-error" role="alert">
                    {errors.neighborhood}
                  </p>
                )}
              </div>
            </div>

            <Button type="submit" size="lg" className="search-primary-button">
              Continuar
              <ArrowRight aria-hidden="true" />
            </Button>
            <p className="search-note">Sem compromisso. Você escolhe o ritmo.</p>
          </form>
        )}

        {step === 1 && (
          <div>
            <div className="search-step-heading">
              <span className="search-icon" aria-hidden="true">
                <KeyRound />
              </span>
              <div>
                <p className="search-eyebrow">Seu próximo passo</p>
                <h2 ref={questionRef} tabIndex={-1}>
                  Você quer comprar ou alugar?
                </h2>
              </div>
            </div>
            <p className="search-context">
              {answers.city} · {answers.neighborhood}
            </p>
            <div className="search-options" role="group" aria-label="Tipo de negócio">
              {transactionOptions.map(({ value, description, icon: Icon }) => (
                <Button
                  key={value}
                  type="button"
                  variant="outline"
                  className="search-option"
                  onClick={() => selectTransaction(value)}
                >
                  <span className="search-option-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="search-option-copy">
                    <strong>{value}</strong>
                    <small>{description}</small>
                  </span>
                  <ArrowRight className="search-option-arrow" aria-hidden="true" />
                </Button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="search-step-heading">
              <span className="search-icon" aria-hidden="true">
                <House />
              </span>
              <div>
                <p className="search-eyebrow">Para {answers.transaction.toLowerCase()}</p>
                <h2 ref={questionRef} tabIndex={-1}>
                  Qual tipo de imóvel você procura?
                </h2>
              </div>
            </div>
            <p className="search-context">
              {answers.city} · {answers.neighborhood}
            </p>
            <div className="search-options search-property-options" role="group" aria-label="Tipo de imóvel">
              {propertyTypeOptions.map(({ value, icon: Icon }) => (
                <Button
                  key={value}
                  type="button"
                  variant="outline"
                  className="search-option search-property-option"
                  onClick={() => selectPropertyType(value)}
                >
                  <span className="search-option-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <strong>{value}</strong>
                  <ArrowRight className="search-option-arrow" aria-hidden="true" />
                </Button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="search-step-heading">
              <span className="search-icon" aria-hidden="true">
                <Check />
              </span>
              <div>
                <p className="search-eyebrow">Tudo certo por aqui</p>
                <h2 ref={questionRef} tabIndex={-1}>
                  Suas preferências estão reunidas.
                </h2>
              </div>
            </div>

            <div className="search-summary" aria-label="Respostas da busca">
              <button type="button" onClick={() => setStep(0)} aria-label="Editar cidade e bairro">
                <span>Cidade e bairro</span>
                <strong>
                  {answers.city} · {answers.neighborhood}
                </strong>
              </button>
              <button type="button" onClick={() => setStep(1)} aria-label="Editar tipo de negócio">
                <span>Tipo de negócio</span>
                <strong>{answers.transaction}</strong>
              </button>
              <button type="button" onClick={() => setStep(2)} aria-label="Editar tipo de imóvel">
                <span>Tipo de imóvel</span>
                <strong>{answers.propertyType}</strong>
              </button>
            </div>

            <div className="search-empty" role="status">
              <Search aria-hidden="true" />
              <div>
                <h3>A vitrine de imóveis está sendo preparada.</h3>
                <p>
                  Esta busca ainda não está conectada a uma base de imóveis. Quando os anúncios forem
                  integrados, as opções compatíveis com suas escolhas aparecerão neste espaço.
                </p>
              </div>
            </div>
            <p className="search-empty-note">Você pode revisar qualquer resposta acima.</p>
          </div>
        )}
      </div>
    </section>
  );
}
