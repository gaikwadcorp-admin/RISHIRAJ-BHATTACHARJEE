const OurPartners = () => {
  return (
    <div className="relative bg-gradient-to-r from-[#E64237E5] to-[#CE3631]">
      {/* Pattern Background - Separate Layer */}
      <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-bottom opacity-30" />
      <h2 className="text-center text-2xl md:text-5xl font-semibold text-white pt-12">
        OUR PARTNERS
      </h2>
      <div className="flex justify-center py-10">
        <div className="flex flex-wrap justify-center gap-8 w-full px-4">
          {[
            { src: "/our-partners/L&T.png", alt: "L&T" },
            { src: "/our-partners/Kohler.png", alt: "Kohler" },
            { src: "/our-partners/Jaquar.png", alt: "Jaquar" },
            { src: "/our-partners/qubo.png", alt: "Qubo" }, //
            { src: "/our-partners/Grohe.png", alt: "Grohe" },
            { src: "/our-partners/franke.png", alt: "Franke" }, //
            { src: "/our-partners/polycab.png", alt: "Polycab" }, //
            { src: "/our-partners/LdG.png", alt: "Landmark Design Group" },
          ].map((partner, index) => (
            <img
              key={index}
              className="aspect-square size-30 md:size-40 object-contain p-2"
              src={partner.src}
              alt={partner.alt}
              onError={(e) => {
                console.error(`Error loading image: ${partner.src}`, e);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurPartners;
