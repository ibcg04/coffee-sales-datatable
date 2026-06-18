

export const getSalesCoffee = async () => 
{
  const url = "https://raw.githubusercontent.com/DATA-DAWM/Datos/refs/heads/main/Coffee/Coffe_sales.xml";
  
  const responses = await fetch(url);
  
  return await responses.text();
};