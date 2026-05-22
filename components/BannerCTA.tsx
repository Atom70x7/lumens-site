export default function BannerCTA() {
  return (
    <section
      className="relative py-24 text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.78), rgba(0,0,0,0.78)), url('https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-bold leading-tight mb-8">
          Sua empresa precisa de soluções elétricas com <span className="text-primary">segurança e qualidade?</span>
        </h2>
        <a
          href="https://wa.me/551934951560"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border-2 border-white text-white hover:bg-white hover:text-dark font-bold text-base px-10 py-4 rounded-lg transition-all duration-200"
        >
          Fale com um especialista
        </a>
      </div>
    </section>
  )
}
