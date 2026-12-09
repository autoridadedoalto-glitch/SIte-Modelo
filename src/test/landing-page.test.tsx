import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LandingPage } from "@/routes/index";

function fillLocation(city = "Cidade Exemplo", neighborhood = "Bairro Exemplo") {
  fireEvent.change(screen.getByLabelText("CIDADE"), { target: { value: city } });
  fireEvent.change(screen.getByLabelText("BAIRRO"), { target: { value: neighborhood } });
}

function completeSearch() {
  fillLocation();
  fireEvent.click(screen.getByRole("button", { name: /continuar/i }));
  fireEvent.click(screen.getByRole("button", { name: /comprar/i }));
  fireEvent.click(screen.getByRole("button", { name: /apartamento/i }));
}

describe("Imóveis de Boa home page", () => {
  it("keeps the initial search limited to city, neighborhood and one continue button", () => {
    const { container } = render(<LandingPage />);

    expect(screen.getByRole("img", { name: "Imóveis de Boa" })).toBeInTheDocument();
    expect(screen.getByLabelText("CIDADE")).toBeInTheDocument();
    expect(screen.getByLabelText("BAIRRO")).toBeInTheDocument();
    expect(screen.getAllByRole("textbox")).toHaveLength(2);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.getByRole("button", { name: /continuar/i })).toBeInTheDocument();
    expect(container.querySelector("nav")).toBeNull();
    expect(screen.queryByText(/preço|quartos|banheiros|metragem/i)).not.toBeInTheDocument();
  });

  it("requires city and neighborhood before advancing", () => {
    render(<LandingPage />);

    fireEvent.click(screen.getByRole("button", { name: /continuar/i }));

    expect(screen.getByText("Informe a cidade para continuar.")).toBeInTheDocument();
    expect(screen.getByText("Informe o bairro para continuar.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Onde você quer estar?" })).toBeInTheDocument();
  });

  it("advances through business and property type, then shows the honest empty state", () => {
    render(<LandingPage />);

    completeSearch();

    expect(screen.getByText("Busca configurada")).toBeInTheDocument();
    expect(screen.getByText("A vitrine de imóveis está sendo preparada.")).toBeInTheDocument();
    expect(screen.getByText(/ainda não está conectada a uma base de imóveis/i)).toBeInTheDocument();
    expect(screen.getByText("Cidade Exemplo · Bairro Exemplo")).toBeInTheDocument();
    expect(screen.getByText("Comprar")).toBeInTheDocument();
    expect(screen.getByText("Apartamento")).toBeInTheDocument();
    expect(screen.queryByText(/R\$/)).not.toBeInTheDocument();
  });

  it("allows editing an answer and going back without losing the location", () => {
    render(<LandingPage />);
    completeSearch();

    fireEvent.click(screen.getByRole("button", { name: "Editar tipo de negócio" }));
    expect(
      screen.getByRole("heading", { name: "Você quer comprar ou alugar?" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /voltar/i }));

    expect(screen.getByLabelText("CIDADE")).toHaveValue("Cidade Exemplo");
    expect(screen.getByLabelText("BAIRRO")).toHaveValue("Bairro Exemplo");
  });
});
