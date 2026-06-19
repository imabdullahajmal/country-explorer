import { error } from "console";

async function getDetailsByName(name: string) {
  if (name || name.length<4) {
    const country_data_raw = await fetch(
      `https://api.restcountries.com/countries/v5?q=${name}`,
      { headers: { Authorization: `Bearer ${process.env.RC_APIKEY}` } },
    );
    const data = await country_data_raw.json()
    console.log(data);
    console.log(data.data.objects);
  }else{
    throw new Error("Invalid Country Name")
  }
}

export default async function CountryPage({
  params,
}: {
  params: { name: string };
}) {
  const { name } = await params;
  getDetailsByName(name);
  return <div className="container">{name}</div>;
}
