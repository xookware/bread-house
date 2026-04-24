"use client";

import { FormEvent, useMemo, useState } from "react";
import { catalogProducts, ProductCategory } from "./data/catalog";

type OrderForm = {
  orderSelection: string;
  quantity: string;
  orderDate: string;
  deliveryDate: string;
  fullName: string;
  phone: string;
  email: string;
  shippingAddress: string;
};

type SubmitState = {
  loading: boolean;
  success: boolean;
  error: string;
};

function formatOrderDate(date: Date) {
  return new Intl.DateTimeFormat("es-ES", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function getMinDeliveryDate() {
  const now = new Date();
  const min = new Date(now);
  min.setDate(min.getDate() + 2);
  return min.toISOString().split("T")[0];
}

export default function Home() {
  const [lang, setLang] = useState<"es" | "en">("es");
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategory>("all");

  const [form, setForm] = useState<OrderForm>(() => ({
    orderSelection: "",
    quantity: "",
    orderDate: formatOrderDate(new Date()),
    deliveryDate: "",
    fullName: "",
    phone: "",
    email: "",
    shippingAddress: "",
  }));

  const [submitState, setSubmitState] = useState<SubmitState>({
    loading: false,
    success: false,
    error: "",
  });

  const minDeliveryDate = useMemo(() => getMinDeliveryDate(), []);

  const t = useMemo(() => {
    const content = {
      es: {
        brandTop: "Melodies of Flavor",
        brand: "BREAD HOUSE",
        navHome: "Inicio",
        navCatalog: "Catalogo",
        navHow: "Como Comprar",
        login: "Entrar",
        cart: "Solicitar",
        badge: "DEL HORNO A TU PUERTA",
        heroTitle:
          "Sabor auténtico, elaboración artesanal con entrega a domicilio.",
        heroText:
          "Ofertamos dulces, panes y postres artesanales con un toque casero, ingredientes de calidad y entrega a domicilio para fiestas, cumpleanos y momentos especiales.",
        explore: "Explorar dulces",
        collections: "Comprar",
        responsive: "Responsive",
        contactFlow: "Pedido por correo",
        informativeSite: "Sitio informativo",
        features: [
          "Diseno adaptable para PC, tablet y telefono",
          "Catalogo visual de productos",
          "Solicitud de pedido desde la misma web",
          "Entrega coordinada segun disponibilidad",
          "Panel listo para catalogo, promos y temporadas",
          "Base preparada para seguridad y escalabilidad",
        ],
        catalogTag: "Catalogo",
        catalogTitle: "Nuestros dulces destacados",
        all: "Todos",
        macarons: "Dulces",
        gifts: "Regalos",
        season: "Temporada",
        addToCart: "Solicitar",
        processTag: "Como comprar",
        processTitle: "Selecciona y solicita tu pedido",
        steps: [
          {
            title: "Selecciona",
            text: "Explora dulces, cajas y postres con fotos claras y descripciones simples.",
          },
          {
            title: "Solicita",
            text: "Completa el formulario con tu pedido, cantidad y datos de contacto.",
          },
          {
            title: "Confirmacion",
            text: "Te contactaremos para confirmar disponibilidad, entrega y forma de pago.",
          },
        ],
        infoTag: "Solicitud de pedido",
        infoTitle: "Datos para contacto y entrega",
        infoText1:
          "No se solicitan pagos en esta web. El cliente envia su solicitud y luego se coordina directamente la entrega y la forma de pago.",
        infoText2:
          "La fecha de pedido es automatica. La fecha de entrega debe respetar el tiempo minimo requerido al momento de solicitar.",
        orderSelection: "Pedido / Seleccion",
        quantity: "Cantidad",
        orderDate: "Fecha de pedido",
        orderDateHelp: "Esta fecha se genera automaticamente al momento de hacer la solicitud.",
        deliveryDate: "Fecha de entrega",
        deliveryDateDesired: "Fecha de entrega deseada",
        deliveryDateHelp: "Elige la fecha en que deseas recibir tu pedido.",
        fullName: "Nombre y Apellidos",
        phone: "Telefono",
        email: "Correo",
        shippingAddress: "Direccion de Envio",
        sendRequest: "Enviar solicitud",
        sending: "Enviando...",
        successMessage:
          "Solicitud enviada correctamente. Te contactaremos pronto.",
        errorMinDate:
          "La fecha de entrega debe ser como minimo desde pasado manana.",
        footer: "BREAD HOUSE · Melodies of Flavor",
        noteTitle: "Importante",
        stepLabel: "Paso",
        directLabel: "Directo",
        stageLabel: "Etapa 1",
        footerResponsive: "Responsive",
        footerCatalog: "Catalogo",
        footerImages: "Imagenes",
        genericError: "Ocurrio un error al enviar la solicitud.",
        sendError: "No se pudo enviar la solicitud.",
        noteText:
          "No se solicitan datos de pago en esta web. El cobro se coordina posteriormente por via personal o telefonica.",
      },
      en: {
        brandTop: "Melodies of Flavor",
        brand: "BREAD HOUSE",
        navHome: "Home",
        navCatalog: "Catalog",
        navHow: "How to Buy",
        login: "Sign in",
        cart: "Request",
        badge: "FROM OVEN TO YOUR DOOR",
        heroTitle:
          "Authentic flavor, handcrafted baking with home delivery.",
        heroText:
          "We offer handcrafted sweets, breads, and desserts with a homemade touch, quality ingredients, and home delivery for parties, birthdays, and special moments.",
        explore: "Explore sweets",
        collections: "Shop",
        responsive: "Responsive",
        contactFlow: "Order by email",
        informativeSite: "Informative site",
        features: [
          "Adaptive design for desktop, tablet, and phone",
          "Visual product catalog",
          "Order request from the same website",
          "Delivery coordinated upon availability",
          "Panel ready for catalog, promos, and seasons",
          "Foundation prepared for security and scalability",
        ],
        catalogTag: "Catalog",
        catalogTitle: "Featured sweets",
        all: "All",
        macarons: "Sweets",
        gifts: "Gifts",
        season: "Seasonal",
        addToCart: "Request",
        processTag: "How to buy",
        processTitle: "Choose and request your order",
        steps: [
          {
            title: "Choose",
            text: "Browse sweets, boxes, and desserts with clear photos and simple descriptions.",
          },
          {
            title: "Request",
            text: "Complete the form with your order, quantity, and contact details.",
          },
          {
            title: "Confirmation",
            text: "We will contact you to confirm availability, delivery, and payment method.",
          },
        ],
        infoTag: "Order request",
        infoTitle: "Contact and delivery details",
        infoText1:
          "No payments are requested on this website. The customer sends a request and then delivery and payment are coordinated directly.",
        infoText2:
          "The order date is automatic. The delivery date must respect the minimum required preparation time.",
        orderSelection: "Order / Selection",
        quantity: "Quantity",
        orderDate: "Order date",
        orderDateHelp: "This date is generated automatically when the request is submitted.",
        deliveryDate: "Delivery date",
        deliveryDateDesired: "Desired delivery date",
        deliveryDateHelp: "Choose the date when you would like to receive your order.",
        fullName: "Full name",
        phone: "Phone",
        email: "Email",
        shippingAddress: "Shipping address",
        sendRequest: "Send request",
        sending: "Sending...",
        successMessage:
          "Request sent successfully. We will contact you soon.",
        errorMinDate:
          "The delivery date must be at least the day after tomorrow.",
        footer: "BREAD HOUSE · Melodies of Flavor",
        noteTitle: "Important",
        stepLabel: "Step",
        directLabel: "Direct",
        stageLabel: "Phase 1",
        footerResponsive: "Responsive",
        footerCatalog: "Catalog",
        footerImages: "Images",
        genericError: "An error occurred while sending the request.",
        sendError: "The request could not be sent.",
        noteText:
          "No payment details are requested on this website. Payment is coordinated later personally or by phone.",
      },
    };

    return content[lang];
  }, [lang]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") {
      return catalogProducts;
    }

    return catalogProducts.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  function updateField<K extends keyof OrderForm>(key: K, value: OrderForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSubmitState({
      loading: false,
      success: false,
      error: "",
    });

    if (form.deliveryDate < minDeliveryDate) {
      setSubmitState({
        loading: false,
        success: false,
        error: t.errorMinDate,
      });
      return;
    }

    try {
      setSubmitState({
        loading: true,
        success: false,
        error: "",
      });

      const response = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          orderDate: formatOrderDate(new Date()),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || t.sendError);
      }

      setForm({
        orderSelection: "",
        quantity: "",
        orderDate: formatOrderDate(new Date()),
        deliveryDate: "",
        fullName: "",
        phone: "",
        email: "",
        shippingAddress: "",
      });

      setSubmitState({
        loading: false,
        success: true,
        error: "",
      });
    } catch (error) {
      setSubmitState({
        loading: false,
        success: false,
        error:
          error instanceof Error
            ? error.message
            : t.genericError,
      });
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-stone-50 text-stone-800">
      <header className="sticky top-0 z-30 border-b border-rose-100/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-rose-500">
              {t.brandTop}
            </p>
            <h1 className="text-xl font-semibold sm:text-2xl">{t.brand}</h1>
          </div>

          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#inicio" className="hover:text-rose-500">
              {t.navHome}
            </a>
            <a href="#catalogo" className="hover:text-rose-500">
              {t.navCatalog}
            </a>
            <a href="#proceso" className="hover:text-rose-500">
              {t.navHow}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex overflow-hidden rounded-full border border-stone-300">
              <button
                className={`px-3 py-2 text-sm ${lang === "es" ? "bg-stone-900 text-white" : "bg-white"}`}
                onClick={() => setLang("es")}
              >
                ES
              </button>
              <button
                className={`px-3 py-2 text-sm ${lang === "en" ? "bg-stone-900 text-white" : "bg-white"}`}
                onClick={() => setLang("en")}
              >
                EN
              </button>
            </div>
            <a
              href="#solicitud"
              className="rounded-full bg-stone-900 px-4 py-2 text-sm text-white shadow-sm hover:opacity-90"
            >
              {t.cart}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section
          id="inicio"
          className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center lg:px-8 lg:py-20"
        >
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-rose-100 px-3 py-1 text-sm text-rose-700">
              {t.badge}
            </span>

            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              {t.heroTitle}
            </h2>

            <p className="max-w-xl text-base leading-7 text-stone-600 sm:text-lg">
              {t.heroText}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#catalogo"
                className="rounded-full bg-rose-500 px-6 py-3 text-center text-white shadow-lg shadow-rose-200 hover:opacity-90"
              >
                {t.explore}
              </a>
              <a
                href="#proceso"
                className="rounded-full border border-stone-900 px-6 py-3 text-center text-stone-900 hover:bg-white"
              >
                {t.collections}
              </a>
            </div>

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-100">
                <p className="text-2xl font-semibold">100%</p>
                <p className="text-sm text-stone-500">{t.responsive}</p>
              </div>
              <div className="rounded-2xl bg-stone-900 p-4 text-white shadow-sm">
                <p className="text-2xl font-semibold">{t.directLabel}</p>
                <p className="text-sm text-stone-300">{t.contactFlow}</p>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-100">
                <p className="text-2xl font-semibold">{t.stageLabel}</p>
                <p className="text-sm text-stone-500">{t.informativeSite}</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-4 top-8 hidden h-32 w-32 rounded-full bg-rose-100 blur-3xl sm:block" />
            <div className="absolute -bottom-4 right-0 hidden h-36 w-36 rounded-full bg-stone-300 blur-3xl sm:block" />
            <div className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl ring-1 ring-stone-100">
              <img
                src="/images/hero.jpg"
                alt="Dulces principales"
                className="h-[320px] w-full rounded-[1.5rem] object-cover sm:h-[420px]"
              />
            </div>
          </div>
        </section>

        <section
          id="catalogo"
          className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-rose-500">
                {t.catalogTag}
              </p>
              <h3 className="mt-2 text-3xl font-semibold">{t.catalogTitle}</h3>
            </div>

            <div className="flex flex-wrap gap-2 text-sm">
              {[
                { key: "all" as const, label: t.all },
                { key: "sweets" as const, label: t.macarons },
                { key: "gifts" as const, label: t.gifts },
                { key: "seasonal" as const, label: t.season },
              ].map((category) => (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setActiveCategory(category.key)}
                  className={`rounded-full px-4 py-2 ${
                    activeCategory === category.key
                      ? "bg-stone-900 text-white"
                      : "border border-stone-300"
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-stone-100 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name[lang]}
                    className="h-64 w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-stone-700 shadow-sm">
                    {product.tag[lang]}
                  </span>
                </div>
                <div className="space-y-4 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-semibold">{product.name[lang]}</h4>
                      <p className="mt-2 text-sm leading-6 text-stone-600">
                        {product.description[lang]}
                      </p>
                    </div>
                    <span className="whitespace-nowrap text-lg font-semibold text-rose-500">
                      {product.price}
                    </span>
                  </div>
                  <a
                    href="#solicitud"
                    className="block w-full rounded-full bg-stone-900 px-4 py-3 text-center text-sm font-medium text-white hover:opacity-90"
                  >
                    {t.addToCart}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="proceso"
          className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
        >
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2rem] bg-stone-900 p-8 text-white">
              <p className="text-sm uppercase tracking-[0.3em] text-rose-200">
                {t.processTag}
              </p>
              <h3 className="mt-3 text-3xl font-semibold">{t.processTitle}</h3>

              <div className="mt-8 grid gap-4">
                {t.steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-2xl bg-white/10 p-5 backdrop-blur"
                  >
                    <p className="text-sm text-rose-100">{t.stepLabel} {index + 1}</p>
                    <h4 className="mt-1 text-xl font-medium">{step.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-stone-200">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-stone-100">
              <p className="text-sm uppercase tracking-[0.3em] text-rose-500">
                {t.noteTitle}
              </p>
              <h3 className="mt-3 text-3xl font-semibold">{t.infoTitle}</h3>

              <div className="mt-6 grid gap-4">
                <div className="rounded-2xl border border-stone-200 p-5">
                  <p className="text-sm leading-6 text-stone-600">
                    {t.infoText1}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 p-5">
                  <p className="text-sm leading-6 text-stone-600">
                    {t.infoText2}
                  </p>
                </div>

                <div className="rounded-2xl bg-rose-50 p-5 text-sm text-stone-700">
                  {t.noteText}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="solicitud"
          className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
        >
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-stone-100">
              <p className="text-sm uppercase tracking-[0.3em] text-rose-500">
                {t.infoTag}
              </p>
              <h3 className="mt-3 text-3xl font-semibold">{t.infoTitle}</h3>

              <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
                <textarea
                  value={form.orderSelection}
                  onChange={(e) => updateField("orderSelection", e.target.value)}
                  placeholder={t.orderSelection}
                  className="min-h-[120px] rounded-2xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-stone-900"
                  required
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="number"
                    min="1"
                    value={form.quantity}
                    onChange={(e) => updateField("quantity", e.target.value)}
                    placeholder={t.quantity}
                    className="rounded-2xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-stone-900"
                    required
                  />

                  <div className="grid gap-2">
                    <label className="px-1 text-sm font-medium text-stone-600">
                      {t.orderDate}
                    </label>
                    <input
                      type="text"
                      value={form.orderDate}
                      readOnly
                      className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-500 outline-none"
                    />
                    <p className="px-1 text-xs text-stone-500">
                      {t.orderDateHelp}
                    </p>
                  </div>
                </div>

                <div className="grid gap-2">
                  <label className="px-1 text-sm font-medium text-stone-600">
                    {t.deliveryDateDesired}
                  </label>
                  <input
                    type="date"
                    min={minDeliveryDate}
                    value={form.deliveryDate}
                    onChange={(e) => updateField("deliveryDate", e.target.value)}
                    className="rounded-2xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-stone-900"
                    required
                  />
                  <p className="px-1 text-xs text-stone-500">
                    {t.deliveryDateHelp}
                  </p>
                </div>

                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder={t.fullName}
                  className="rounded-2xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-stone-900"
                  required
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder={t.phone}
                    className="rounded-2xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-stone-900"
                    required
                  />

                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder={t.email}
                    className="rounded-2xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-stone-900"
                    required
                  />
                </div>

                <input
                  type="text"
                  value={form.shippingAddress}
                  onChange={(e) => updateField("shippingAddress", e.target.value)}
                  placeholder={t.shippingAddress}
                  className="rounded-2xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-stone-900"
                  required
                />

                <button
                  type="submit"
                  disabled={submitState.loading}
                  className="mt-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitState.loading ? t.sending : t.sendRequest}
                </button>

                {submitState.success ? (
                  <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {t.successMessage}
                  </div>
                ) : null}

                {submitState.error ? (
                  <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {submitState.error}
                  </div>
                ) : null}
              </form>
            </div>

            <aside className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl ring-1 ring-stone-100">
              <img
                src="/images/order-side.jpg"
                alt="Dulces y panaderia artesanal"
                className="h-full min-h-[320px] w-full rounded-[1.5rem] object-cover"
              />
            </aside>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-stone-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>{t.footer}</p>
          <div className="flex gap-4">
            <span>{t.footerResponsive}</span>
            <span>{t.footerCatalog}</span>
            <span>{t.footerImages}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
