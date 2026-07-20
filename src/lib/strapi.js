const API_URL = "https://cms.sevenverse.in/api";

export async function getHomepage() {
  const res = await fetch(`${API_URL}/homepage?populate=*`, {
    next: { revalidate: 60 }
  });

  const data = await res.json();
  return data.data;
}