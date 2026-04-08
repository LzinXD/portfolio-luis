import { useState } from "react";
import HudFrame from "./HudFrame";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ContactSection = () => {
  const { ref, isVisible } = useScrollReveal();

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Dados enviados:", form);

    // aqui você pode integrar com backend ou serviço tipo EmailJS
    alert("Mensagem enviada com sucesso 🚀");

    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 bg-muted/20 relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="absolute inset-0 scanline pointer-events-none opacity-30" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-px bg-danger" />
          <h2 className="font-orbitron text-2xl font-bold uppercase tracking-wider">
            Comunicação
          </h2>
          <div className="flex-1 h-px bg-border" />
          <span className="font-mono text-xs text-muted-foreground">
            FREQ_CHANNEL
          </span>
        </div>

        <div className="max-w-2xl mx-auto">
          <HudFrame
            label="TRANSMISSÃO"
            className="p-8 bg-card/50 backdrop-blur-sm"
          >
            <p className="text-center text-muted-foreground mb-8 font-mono text-sm">
              &gt; Envie uma mensagem direta
            </p>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="SEU NOME"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full p-3 bg-transparent border border-border focus:border-tactical outline-none font-mono text-sm"
              />

              <input
                type="email"
                name="email"
                placeholder="SEU EMAIL"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-3 bg-transparent border border-border focus:border-tactical outline-none font-mono text-sm"
              />

              <textarea
                name="message"
                placeholder="SUA MENSAGEM"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
                className="w-full p-3 bg-transparent border border-border focus:border-tactical outline-none font-mono text-sm resize-none"
              />

              <button
                type="submit"
                className="w-full p-3 border border-tactical text-tactical font-mono tracking-widest hover:bg-tactical hover:text-black transition-all duration-300"
              >
                ENVIAR TRANSMISSÃO
              </button>
            </form>

            {/* Contatos existentes */}
            <div className="space-y-4 mt-8">
              {[
                { label: "EMAIL", value: "jlbcnm@gmail.com", href: "mailto:jlbcnm@gmail.com" },
                { label: "GITHUB", value: "github.com/LzinXD", href: "https://github.com/LzinXD" },
                { label: "LINKEDIN", value: "linkedin.com/in/luis-bacelar", href: "https://www.linkedin.com/in/luis-bacelar-9a355928a/" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 border border-border hover:border-tactical/50 transition-all duration-300 group"
                >
                  <span className="font-mono text-xs text-muted-foreground tracking-widest">
                    {link.label}
                  </span>
                  <span className="font-rajdhani group-hover:text-tactical transition-colors">
                    {link.value}
                  </span>
                </a>
              ))}
            </div>

            {/* decoração */}
            <div className="mt-8 pt-6 border-t border-border flex items-center justify-center gap-4">
              <div className="w-3 h-3 border border-tactical rotate-45" />
              <span className="font-mono text-xs text-muted-foreground">
                CODEC 140.85
              </span>
              <div className="w-3 h-3 border border-tactical rotate-45" />
            </div>
          </HudFrame>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;