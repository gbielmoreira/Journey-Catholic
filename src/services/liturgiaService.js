export async function getLiturgiaDoDia() {
  try {
    const res = await fetch("https://liturgia.up.railway.app/v2/");
    if (!res.ok) throw new Error("Falha ao buscar liturgia do dia");
    const data = await res.json();
    console.log(data)
    return data;
  } catch (error) {
    console.error("Erro Liturgia API:", error);
    throw error;
  }
}
export async function getSantoDoDia() {
  try {
    const res = await fetch("https://liturgia.up.railway.app/v2/santos");

    if (!res.ok) {
      throw new Error("Falha ao buscar Santo do Dia");
    }

    return await res.json(); // retorna { data, santos: [...] }
  } catch (error) {
    console.error("Erro Santo do Dia API:", error);
    throw error;
  }
}