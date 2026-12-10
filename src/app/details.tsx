import { Stack, useLocalSearchParams } from "expo-router";
import {  StyleSheet, Text,View } from "react-native";
import { usePokeDetails } from "@/hooks/usePokeDetails";
import { StatBar } from "@/components/StatBar";



export default function Details() {



  const params = useLocalSearchParams();
  //@ts-ignore
  const nameCaps = params.name.toString();

  const capitalized = nameCaps.charAt(0).toUpperCase() + nameCaps.slice(1);

  const details = usePokeDetails(params.name)

  // const hpValue = details?.stats[0].base_stat
  // const attack = details?.stats[1].base_stat
  // const defense = details?.stats[2]
  // const spAttack = details?.stats[3]
  // const spDefense = details?.stats[4]
  // const speed = details?.stats[5]


  const STAT_LABELS: Record<string, string> = {
    hp: 'HP    ',
    attack: 'ATK  ',
    defense: 'DEF  ',
    'special-attack': 'SATK',
    'special-defense': 'SDEF',
    speed: 'SPD  ',
  };




  return (

<>
      <Stack.Screen options={{ title: capitalized }}  />

      <View style={{ flexDirection: "column", alignItems: "center",marginTop:90 ,gap:10,}}>

        {/*@ts-ignore*/}
        {details?.stats?.map((stat) => (
          <StatBar
            key={stat.stat.name}
            statName={STAT_LABELS[stat.stat.name] ?? stat.stat.name}
            statValue={stat.base_stat}
          />
        ))}



        </View>

</>
  );
}
