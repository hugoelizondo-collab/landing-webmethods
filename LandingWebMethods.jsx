import React from "react";
import { motion } from "framer-motion";
import { Check, Zap, Shield, Link2, BarChart3, Headset, Sparkles, ArrowRight, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// ❗️Notas
// - Reemplaza COMPANY_NAME, CONTACT_EMAIL y WHATSAPP_LINK.
// - Si usas Formspree, reemplaza action por tu endpoint.
// - Coloca tu logo en el <img> marcado como TODO.

const features = [
  {
    icon: <Link2 className="w-6 h-6" aria-hidden />,
    title: "Integración en días, no meses",
    desc: "Conectamos ERP, CRM, e‑commerce, bases de datos y APIs con plantillas listas y conectores de webMethods iPaaS.",
  },
  {
    icon: <Shield className="w-6 h-6" aria-hidden />,
    title: "Seguridad y cumplimiento",
    desc: "Diseño con mejores prácticas, cifrado y gobierno API. Alineado a ISO 27001 e ISO 20000.",
  },
  {
    icon: <BarChart3 className="w-6 h-6" aria-hidden />,
    title: "Visibilidad end‑to‑end",
    desc: "Monitoreo de flujos, trazabilidad y alertas proactivas para operaciones 24/7.",
  },
  {
    icon: <Zap className="w-6 h-6" aria-hidden />,
    title: "Automatización empresarial",
    desc: "Orquestación de procesos, mensajería, B2B/EDI y microservicios para escalar sin fricción.",
  },
];

const useCases = [
  "Sincronización maestro de clientes y productos",
  "Pedidos y facturación entre ERP ↔ e‑commerce",
  "APIs seguras para partners y apps móviles",
  "Integración B2B/EDI (X12, EDIFACT) con SLA",
  "Migración de ESB on‑prem a iPaaS",
  "Observabilidad y gobierno de APIs",
];

const faqs = [
  {
    q: "¿Qué es webMethods?",
    a: "La suite de integración y APIs de Software AG (on‑prem y iPaaS) para conectar sistemas, datos y procesos de forma segura y escalable.",
  },
  {
    q: "¿Cuánto tarda un proyecto típico?",
    a: "Un MVP suele ir de 2 a 6 semanas según alcance y conectores. Usamos aceleradores y plantillas para reducir tiempos.",
  },
  {
    q: "¿Pueden operar 24/7?",
    a: "Sí. Ofrecemos AMS y monitoreo con SLAs, dashboard de salud y soporte on‑call.",
  },
  {
    q: "¿Trabajan con nubes públicas?",
    a: "Sí. Diseñamos e integramos en AWS, Azure y GCP, y/o esquemas híbridos según políticas del cliente.",
  },
];

export default function LandingWebMethods() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/60 border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* TODO: Reemplazar por tu logo */}
            <div className="w-9 h-9 rounded-2xl bg-slate-900 text-white grid place-content-center font-bold">GT</div>
            <div className="leading-tight">
              <p className="font-semibold">COMPANY_NAME</p>
              <p className="text-xs text-slate-500">Partner de Software AG • Especialistas en webMethods</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild className="rounded-2xl">
              <a href="#contacto">Solicitar propuesta</a>
            </Button>
            <Button variant="outline" asChild className="rounded-2xl">
              <a href="#demo">Agenda demo</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)] bg-[radial-gradient(600px_200px_at_50%_-40px,rgba(59,130,246,0.15),transparent)]" />
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 text-sm px-3 py-1 rounded-full bg-blue-600/10 text-blue-700 border border-blue-200">
              <Sparkles className="w-4 h-4" /> webMethods Integration & API Management
            </span>
            <h1 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight">
              Integra tus sistemas <span className="text-blue-600">10× más rápido</span> con webMethods
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Diseñamos, implementamos y operamos integraciones y APIs con la plataforma líder de Software AG. Reduce costos, disminuye errores y acelera tus lanzamientos.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-2xl">
                <a href="#contacto" className="flex items-center gap-2">Solicitar propuesta <ArrowRight className="w-4 h-4" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-2xl">
                <a href="#demo" className="flex items-center gap-2">Agendar demo <Phone className="w-4 h-4" /></a>
              </Button>
            </div>
            <div className="mt-6 text-sm text-slate-500">
              Confianza empresarial · Operación 24/7 · Certificaciones ISO 27001/20000
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="rounded-2xl shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900">Resultados en semanas</h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "Conectores listos: SAP, Oracle, Microsoft, Salesforce, bases de datos, SFTP, REST/SOAP, MQ…",
                    "APIs gobernadas con portal para desarrolladores",
                    "Dashboards de salud e indicadores de negocio",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 text-blue-600" />
                      <span className="text-slate-700">{t}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 md:py-16" id="solucion">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">Por qué elegirnos para tu proyecto webMethods</h2>
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f) => (
              <Card key={f.title} className="rounded-2xl h-full">
                <CardContent className="p-5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 grid place-content-center mb-3">{f.icon}</div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-12 md:py-16 bg-slate-50" id="casos">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Casos de uso frecuentes</h2>
              <p className="mt-2 text-slate-600">Aceleradores probados para entregar valor de negocio rápidamente.</p>
              <ul className="mt-4 grid gap-2">
                {useCases.map((u) => (
                  <li key={u} className="flex items-start gap-3 text-slate-700"><Check className="w-5 h-5 mt-0.5 text-blue-600" /> {u}</li>
                ))}
              </ul>
            </div>
            <Card className="rounded-2xl">
              <CardContent className="p-6">
                <h3 className="font-semibold">Servicios</h3>
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  {[
                    "Evaluación & Roadmap",
                    "Arquitectura & Seguridad",
                    "Implementación ágil",
                    "Gobierno de APIs",
                    "B2B/EDI & Mensajería",
                    "Migración ESB → iPaaS",
                    "AMS 24/7",
                    "Capacitación",
                  ].map((s) => (
                    <div key={s} className="px-3 py-2 rounded-xl bg-white border text-slate-700">{s}</div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-12 md:py-16" id="confianza">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { k: "+8M", v: "horas entregadas" },
              { k: "+1,000", v: "ingenieros en red" },
              { k: "24/7", v: "operación y soporte" },
            ].map((m) => (
              <Card key={m.k} className="rounded-2xl">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-slate-900">{m.k}</div>
                  <div className="text-slate-600">{m.v}</div>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-3">*Cifras de capacidad y experiencia de COMPANY_NAME. Ajusta según tus datos reales.</p>
        </div>
      </section>

      {/* CTA demo */}
      <section id="demo" className="py-12 md:py-16 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Agenda una demo técnica</h2>
            <p className="mt-2 text-slate-200">Te mostramos en vivo cómo conectar tus sistemas y publicar APIs seguras con webMethods.</p>
            <ul className="mt-4 space-y-2 text-slate-200">
              <li className="flex gap-2"><Check className="w-5 h-5 mt-0.5" /> Assessment gratuito de 30 minutos</li>
              <li className="flex gap-2"><Check className="w-5 h-5 mt-0.5" /> Roadmap y estimado de inversión</li>
              <li className="flex gap-2"><Check className="w-5 h-5 mt-0.5" /> PoC/MVP en 2–6 semanas*</li>
            </ul>
          </div>
          <Card className="rounded-2xl bg-white text-slate-900">
            <CardContent className="p-6">
              <form action="https://formspree.io/f/your-id" method="POST" className="grid gap-3">
                <div>
                  <label className="text-sm text-slate-600">Nombre</label>
                  <input name="name" required className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="Tu nombre" />
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-slate-600">Email</label>
                    <input name="email" type="email" required className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="tu@empresa.com" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-600">Teléfono</label>
                    <input name="phone" className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="+52 …" />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-slate-600">Interés principal</label>
                  <select name="interest" className="mt-1 w-full rounded-xl border px-3 py-2">
                    <option>Integración ERP/CRM</option>
                    <option>APIs & Gobierno</option>
                    <option>B2B/EDI</option>
                    <option>Migración ESB → iPaaS</option>
                    <option>AMS/Soporte 24/7</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-slate-600">Mensaje</label>
                  <textarea name="message" rows={4} className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="Cuéntanos tu escenario actual…" />
                </div>
                <input type="hidden" name="source" value="Landing webMethods" />
                <Button type="submit" className="rounded-2xl">Enviar</Button>
                <p className="text-xs text-slate-500">También puedes escribir a <a className="underline" href="mailto:CONTACT_EMAIL">CONTACT_EMAIL</a> o WhatsApp <a className="underline" href="WHATSAPP_LINK" target="_blank" rel="noreferrer">aquí</a>.</p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16" id="faqs">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">Preguntas frecuentes</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {faqs.map((f, i) => (
              <Card key={i} className="rounded-2xl">
                <CardContent className="p-5">
                  <p className="font-semibold">{f.q}</p>
                  <p className="text-slate-600 mt-1 text-sm">{f.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/70 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
          <div>
            <div className="w-9 h-9 rounded-2xl bg-slate-900 text-white grid place-content-center font-bold">GT</div>
            <p className="text-sm text-slate-600 mt-3">Implementamos integración y APIs con webMethods. Consultoría, proyecto llave en mano y AMS 24/7.</p>
          </div>
          <div>
            <p className="font-semibold">Contacto</p>
            <ul className="mt-2 text-sm text-slate-600">
              <li>Email: <a className="underline" href="mailto:CONTACT_EMAIL">CONTACT_EMAIL</a></li>
              <li>WhatsApp: <a className="underline" href="WHATSAPP_LINK" target="_blank" rel="noreferrer">Abrir chat</a></li>
              <li>Teléfono: +52 (___) ___‑____</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Legal</p>
            <ul className="mt-2 text-sm text-slate-600">
              <li>© {new Date().getFullYear()} COMPANY_NAME</li>
              <li>Marca de terceros: webMethods es una marca de Software AG.</li>
              <li>Aviso de privacidad · Términos de servicio</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
