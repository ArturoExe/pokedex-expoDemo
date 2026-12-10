import { useEffect, useState } from "react";
import {  ScrollView, StyleSheet, View,Text } from "react-native";
import { Pokemon } from "../interfaces/IPokemons";
import { Link } from "expo-router";
import { usePokemons } from "../hooks/usePokemons";
import Card from "@/components/Card";
import { SafeAreaView } from "react-native-safe-area-context";




export default function Index() {

  // console.log(JSON.stringify(pokemons[0], null, 2));
  const pokemons: Array<Pokemon> = usePokemons()



  return (
    <SafeAreaView style={{flex:1,margin:10}}>
      <Text style={{fontSize:30,fontWeight:"bold"}}> Pokedex</Text>
      <Text style={{margin:10,fontWeight:"300"}}>Pokemon API implementation, select a pokemon and see their stats and details</Text>
      <ScrollView contentContainerStyle={{alignItems:"center",gap:8}}>




        {pokemons.map((pokemon: Pokemon) => (
          <Link href={{ pathname: "/details", params: {name:pokemon.name} }} key={pokemon.id} >
          <View key={pokemon.id} >
            <Card pokemon={pokemon} />
            </View>

          </Link>



        ))}
      </ScrollView>
 </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
  },
  type: {
    textAlign: "center",
    fontWeight: "500",
    fontSize: 23,
  },
});
