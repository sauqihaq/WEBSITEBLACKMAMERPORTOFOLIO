// Match only the original published files. Replacing a URL in the CMS takes priority.
const base = "https://n7psoblknrgtjieu.public.blob.vercel-storage.com/portfolio/";
const files = new Map<string, string>([
  [base + "image-bJ2FzTiXZoB6KD7OXl9WwGv3ogHeVo.png", "/portfolio-v1/fyne.webp"],
  [base + "ANUBIS_RISING_-_EL_FAYED-RX26IWe6fws0BWqAMGuD9wrd0QV4eJ.mp4", "/portfolio-v1/fos.mp4"],
  [base + "SPG_VOL_2_-_Teaser-sKDyoybmbTKr7MgRhChC91oQwSpGbh.mp4", "/portfolio-v1/spg.mp4"],
  [base + "LAST_CHECK_IN_-_3D_Flyer-LidEXNbq2JydqlTL5sZM0Pyxy4ra74.mp4", "/portfolio-v1/last.mp4"],
  [base + "0001-0215-5sHSnE8vOEhSDlWBXucT2Td7xESszp.mp4", "/portfolio-v1/stalk.mp4"],
  [base + "Untitled-1-9lKJPOzNgLvU77g2rLV6vBDSgt1TnR.png", "/portfolio-v1/dna.webp"],
  [base + "Emblem_Halloween_Reaper_dan_Rumah_Berhantu__1_-nAnoNxEkZrZfkn8jeIWqEXcfLdw7ps.png", "/portfolio-v1/reaper.webp"],
  [base + "Tutorial_BlackMamer_v5-DWqQCPBrX2pG7ZjSt9l9CkRyOrUcDj.mp4", "/portfolio-v1/tutorial.mp4"],
  [base + "1011__4_-QcvyIoFJflTn8MGAK37Me2KmLQe2YM.mp4", "/portfolio-v1/kalle.mp4"],
  [base + "1015__1_-uD8CYiIq2M4YRjqnClOwD1CRGexIw6.mp4", "/portfolio-v1/jhon.mp4"],
  [base + "Tipografi_RIBELLE_Bernuansa_Film_Vintage-eoFBCsJqtUyxN1PuzQIG3EJdT8wec1.png", "/portfolio-v1/ribelle.webp"],
  [base + "COMINGSOON_RIBELLE_V1-TSXsdWV09z8g5exjCXtwymE29PDARo.mp4", "/portfolio-v1/coming.mp4"],
]);

export function portfolioMedia(url: string) {
  const src = files.get(url);
  if (!src) return { src: url, poster: undefined };
  return {
    src,
    poster: src.endsWith(".mp4") ? src.replace(/\.mp4$/, ".webp") : undefined,
  };
}
