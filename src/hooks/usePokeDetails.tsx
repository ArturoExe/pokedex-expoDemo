import { useEffect,useState } from "react";

export function usePokeDetails(name: any) {

  const [details, setDetails] = useState()


 const getDetails = async () =>{
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      const data = await response.json();

      setDetails(data)

    } catch (e) {
      console.log(e)
    }
 }




 useEffect(() => {
   getDetails()

 }, []);

 return details


}
