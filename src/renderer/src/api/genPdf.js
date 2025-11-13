export async function genPdf(osData) {
  try {
    const response = await fetch("http://localhost:3001/post/genpdf", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ osData }),
    });

    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro ao gerar PDF:", error);
    throw error;
  }
}