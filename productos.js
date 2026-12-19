const productos = [
 {
  "i": 0,
  "f": 0,
  "b": "Bagóvit",
  "c": "C",
  "n": "Efecto Luminoso",
  "v": "200 ml",
  "d": "Emulsión hidratante que deja reflejos sutiles sobre la piel. Ideal para destacar brazos, piernas y escote con un acabado luminoso."
 },
 {
  "i": 1,
  "f": 0,
  "b": "Bagóvit",
  "c": "B",
  "n": "Bronceado Progresivo",
  "v": "150 ml",
  "d": "Autobronceante en spray continuo que aporta color de manera gradual. No ofrece protección solar."
 },
 {
  "i": 2,
  "f": 1,
  "b": "Dermaglós",
  "c": "C",
  "n": "Emulsión Hidratación Esencial",
  "v": "300 ml",
  "d": "Emulsión liviana con dosificador para hidratar y suavizar la piel del cuerpo después del baño."
 },
 {
  "i": 3,
  "f": 1,
  "b": "Dermaglós",
  "c": "C",
  "n": "Gel Ultra Hidratación",
  "v": "300 g",
  "d": "Gel corporal con ácido hialurónico para quienes prefieren una textura fresca y ligera en su rutina diaria."
 },
 {
  "i": 4,
  "f": 1,
  "b": "Dermaglós",
  "c": "C",
  "n": "Emulsión Hidratación + Regeneración",
  "v": "300 ml",
  "d": "Emulsión corporal para piel seca o extra seca. Ayuda a recuperar la suavidad de las zonas ásperas."
 },
 {
  "i": 5,
  "f": 2,
  "b": "Hawaiian Tropic",
  "c": "S",
  "n": "Ozono FPS 50+",
  "v": "120 ml",
  "d": "Loción de protección alta en un envase compacto con tapa inferior. Una presentación práctica para llevar en el bolso."
 },
 {
  "i": 6,
  "f": 2,
  "b": "Hawaiian Tropic",
  "c": "S",
  "n": "Sheer Touch FPS 50+",
  "v": "120 ml",
  "d": "Loción solar con acabado luminoso y textura suave, en el formato chico de la línea Sheer Touch."
 },
 {
  "i": 7,
  "f": 3,
  "b": "Fidelité",
  "c": "P",
  "n": "Colormaster Extra Ácido",
  "v": "230 ml",
  "d": "Shampoo de pH ácido para el cuidado del cabello teñido. Ayuda a mantener el brillo y el color después de la coloración."
 },
 {
  "i": 8,
  "f": 3,
  "b": "Fidelité",
  "c": "P",
  "n": "Colormaster Neutro",
  "v": "230 ml",
  "d": "Shampoo cremoso de pH neutro que limpia el cabello en profundidad y respeta el color."
 },
 {
  "i": 9,
  "f": 4,
  "b": "Fidelité",
  "c": "P",
  "n": "Ultra Violet · Tonos 7 a 9",
  "v": "230 ml",
  "d": "Acondicionador corrector con pigmentos violetas para matizar reflejos amarillos en rubios de altura 7 a 9."
 },
 {
  "i": 10,
  "f": 4,
  "b": "Fidelité",
  "c": "P",
  "n": "Ultra Violet · Tonos 10+",
  "v": "230 ml",
  "d": "Acondicionador matizador pensado para rubios muy claros de altura 10 o superior. Aporta suavidad y ayuda a mantener los tonos fríos."
 },
 {
  "i": 11,
  "f": 4,
  "b": "Fidelité",
  "c": "P",
  "n": "Shampoo Ultra Black",
  "v": "230 ml",
  "d": "Shampoo matizador de la línea Reinvention para intensificar los reflejos gris plata y mantener el acabado platinado."
 },
 {
  "i": 12,
  "f": 4,
  "b": "Fidelité",
  "c": "P",
  "n": "Shampoo Ultra Violet",
  "v": "230 ml",
  "d": "Shampoo corrector con pigmentos violetas que ayuda a neutralizar los tonos amarillos en cabellos rubios o decolorados."
 },
 {
  "i": 13,
  "f": 5,
  "b": "Villeneuve",
  "c": "C",
  "n": "Crema Sapolán",
  "v": "200 ml",
  "d": "Crema corporal con extracto de zanahoria. Humecta y suaviza la piel. No contiene factor de protección solar."
 },
 {
  "i": 14,
  "f": 6,
  "b": "Hawaiian Tropic",
  "c": "S",
  "n": "Island Sport FPS 50",
  "v": "240 ml",
  "d": "Loción solar resistente al agua y al sudor, pensada para actividades deportivas al aire libre."
 },
 {
  "i": 15,
  "f": 6,
  "b": "Hawaiian Tropic",
  "c": "A",
  "n": "After Sun Cool Aloe",
  "v": "240 ml",
  "d": "Gel post solar con aloe que aporta una sensación refrescante y ayuda a hidratar la piel después del sol."
 },
 {
  "i": 16,
  "f": 6,
  "b": "Hawaiian Tropic",
  "c": "A",
  "n": "After Sun Silk Hydration",
  "v": "180 ml",
  "d": "Loción post solar con aloe. Su textura sedosa combina la frescura de un gel con la suavidad de una loción hidratante."
 },
 {
  "i": 17,
  "f": 7,
  "b": "Hawaiian Tropic",
  "c": "S",
  "n": "Sheer Touch FPS 30",
  "v": "240 ml",
  "d": "Protector solar corporal de textura ligera con acabado satinado y fragancia tropical."
 },
 {
  "i": 19,
  "f": 7,
  "b": "Hawaiian Tropic",
  "c": "S",
  "n": "Sheer Touch FPS 50+",
  "v": "240 ml",
  "d": "Loción de protección alta con un toque de luminosidad. Presentación grande con tapa inferior."
 },
 {
  "i": 20,
  "f": 8,
  "b": "Fidelité",
  "c": "P",
  "n": "Caviar Anti Age",
  "v": "230 ml",
  "d": "Crema de peinado sin enjuague para facilitar el desenredado, dar suavidad y controlar el frizz."
 },
 {
  "i": 21,
  "f": 8,
  "b": "Fidelité",
  "c": "P",
  "n": "Argán Mythical",
  "v": "230 ml",
  "d": "Crema de peinado con argán que ayuda a dar brillo y disciplina al cabello sin necesidad de enjuagar."
 },
 {
  "i": 22,
  "f": 9,
  "b": "Hawaiian Tropic",
  "c": "B",
  "n": "Tanning Oil FPS 4",
  "v": "240 ml",
  "d": "Aceite bronceador con pulverizador y acabado brillante. Su protección solar es baja."
 },
 {
  "i": 23,
  "f": 9,
  "b": "Hawaiian Tropic",
  "c": "B",
  "n": "Tanning Oil FPS 15",
  "v": "240 ml",
  "d": "Aceite bronceador de textura fluida con aroma tropical y aplicador en spray. Ofrece menor protección que un FPS 30 o 50."
 },
 {
  "i": 24,
  "f": 10,
  "b": "Dermaglós",
  "c": "A",
  "n": "Emulsión Post Solar",
  "v": "200 ml",
  "d": "Emulsión hidratante de textura suave para cuidar la piel después de la exposición solar. Presentación con dosificador."
 },
 {
  "i": 25,
  "f": 11,
  "b": "Hawaiian Tropic",
  "c": "B",
  "n": "Carrot FPS 30",
  "v": "240 ml",
  "d": "Loción bronceadora con zanahoria y textura cremosa. Variante FPS 30 de la línea Carrot."
 },
 {
  "i": 26,
  "f": 11,
  "b": "Hawaiian Tropic",
  "c": "B",
  "n": "Carrot FPS 10",
  "v": "240 ml",
  "d": "Loción bronceadora con zanahoria en envase de tapa inferior. Su nivel de protección es bajo."
 },
 {
  "i": 27,
  "f": 12,
  "b": "Dermaglós",
  "c": "I",
  "n": "Niños FPS 50",
  "v": "180 ml",
  "d": "Emulsión de alta protección para la piel delicada de los chicos. Sin perfume y resistente al agua."
 },
 {
  "i": 28,
  "f": 12,
  "b": "Dermaglós",
  "c": "I",
  "n": "Niños FPS 50 en spray",
  "v": "250 ml",
  "d": "Protector solar infantil con gatillo que facilita distribuir la emulsión sobre el cuerpo."
 },
 {
  "i": 29,
  "f": 12,
  "b": "Dermaglós",
  "c": "I",
  "n": "Bebés FPS 65",
  "v": "120 g",
  "d": "Crema de muy alta protección formulada para la piel delicada del bebé. Consultá la edad indicada en el envase."
 },
 {
  "i": 30,
  "f": 13,
  "b": "Dermaglós",
  "c": "S",
  "n": "Sport FPS 50",
  "v": "100 ml",
  "d": "Protector solar en pomo de la línea deportiva, pensado para acompañar actividades al aire libre."
 },
 {
  "i": 31,
  "f": 13,
  "b": "Dermaglós",
  "c": "S",
  "n": "Mineral FPS 50",
  "v": "90 g",
  "d": "Protector con filtros minerales para pieles sensibles. Su textura en crema permite distribuirlo de forma uniforme."
 },
 {
  "i": 32,
  "f": 14,
  "b": "Dermaglós",
  "c": "S",
  "n": "Invisible FPS 30 en spray",
  "v": "160 ml",
  "d": "Protector solar de acabado transparente con pulverizador manual. Presentación pendiente de confirmación."
 },
 {
  "i": 33,
  "f": 14,
  "b": "Dermaglós",
  "c": "S",
  "n": "Invisible FPS 30 continuo",
  "v": "170 ml",
  "d": "Protector solar transparente en aerosol de pulverización continua. Deja un acabado ligero sobre la piel."
 },
 {
  "i": 34,
  "f": 15,
  "b": "Dermaglós",
  "c": "A",
  "n": "Gel Refrescante Post Solar",
  "v": "150 g",
  "d": "Gel de sensación fresca para hidratar después del sol. Pomo compacto para llevar de viaje."
 },
 {
  "i": 35,
  "f": 15,
  "b": "Dermaglós",
  "c": "A",
  "n": "Emulsión Post Solar",
  "v": "170 ml",
  "d": "Emulsión hidratante para después del sol en frasco con tapa. Ayuda a devolverle suavidad a la piel."
 },
 {
  "i": 36,
  "f": 15,
  "b": "Dermaglós",
  "c": "A",
  "n": "Gel Refrescante Post Solar",
  "v": "300 g",
  "d": "Gel corporal post solar con dosificador. Su textura liviana aporta frescura tras la exposición al sol."
 },
 {
  "i": 37,
  "f": 16,
  "b": "NIVEA Sun",
  "c": "S",
  "n": "Protect & Hydrate FPS 30",
  "v": "200 ml",
  "d": "Loción solar hidratante resistente al agua. Combina el cuidado corporal con protección frente a rayos UVA y UVB."
 },
 {
  "i": 38,
  "f": 16,
  "b": "NIVEA Sun",
  "c": "S",
  "n": "Protect & Hydrate FPS 50",
  "v": "200 ml",
  "d": "Loción corporal con protección alta e hidratación en una fórmula de textura cremosa."
 },
 {
  "i": 39,
  "f": 16,
  "b": "NIVEA Sun",
  "c": "S",
  "n": "Protect & Hydrate FPS 70",
  "v": "200 ml",
  "d": "Protector corporal de muy alta protección con acción hidratante y resistencia al agua."
 },
 {
  "i": 40,
  "f": 17,
  "b": "Bagóvit",
  "c": "I",
  "n": "Solar Kids FPS 50",
  "v": "200 ml",
  "d": "Emulsión solar infantil para el cuidado de la piel de los chicos. Envase de tapa ancha y fácil apertura."
 },
 {
  "i": 41,
  "f": 17,
  "b": "Bagóvit",
  "c": "I",
  "n": "Solar Bebés FPS 75",
  "v": "180 g",
  "d": "Emulsión de muy alta protección desarrollada para la piel delicada del bebé. Verificá la edad de uso en el envase."
 },
 {
  "i": 42,
  "f": 18,
  "b": "Dermaglós",
  "c": "C",
  "n": "Crema Hidratación + Regeneración",
  "v": "100 g",
  "d": "Crema de textura nutritiva para piel seca y extra seca. Ideal para el cuidado puntual de codos y rodillas."
 },
 {
  "i": 43,
  "f": 18,
  "b": "Dermaglós",
  "c": "C",
  "n": "Crema Hidratación Esencial",
  "v": "100 g",
  "d": "Crema corporal para todo tipo de piel que ayuda a mantener la hidratación diaria y aporta suavidad."
 },
 {
  "i": 44,
  "f": 19,
  "b": "NIVEA Sun",
  "c": "S",
  "n": "Protección & Piel Sensible FPS 50+",
  "v": "200 ml",
  "d": "Loción de alta protección diseñada para piel sensible. Fórmula sin perfume para el cuidado corporal."
 },
 {
  "i": 45,
  "f": 19,
  "b": "NIVEA Sun",
  "c": "B",
  "n": "Intense & Bronze FPS 6",
  "v": "200 ml",
  "d": "Loción bronceadora de textura ligera. Su factor de protección solar es bajo."
 },
 {
  "i": 46,
  "f": 20,
  "b": "Bagóvit",
  "c": "S",
  "n": "Solar FPS 50",
  "v": "350 ml",
  "d": "Emulsión corporal de alta protección en formato familiar con dosificador para facilitar la aplicación."
 },
 {
  "i": 47,
  "f": 20,
  "b": "Bagóvit",
  "c": "S",
  "n": "Solar FPS 50",
  "v": "200 ml",
  "d": "Emulsión de alta protección para el cuerpo. La presentación con tapa a presión es práctica para llevar a la playa."
 },
 {
  "i": 48,
  "f": 20,
  "b": "Bagóvit",
  "c": "A",
  "n": "Post Solar Aloe Vera",
  "v": "350 g",
  "d": "Emulsión con aloe vera para hidratar y refrescar la piel después del sol. Envase grande con dosificador."
 }
]

