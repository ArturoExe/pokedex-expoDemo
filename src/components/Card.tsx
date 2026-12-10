
import { Pokemon } from '@/interfaces/IPokemons'
import { colorsByType, getTypeColor } from '@/utils/typeColors'
import { View,Text,StyleSheet,Image } from 'react-native'

interface Props {
  pokemon:Pokemon
}

const Card = ({pokemon}:Props) => {
  console.log(pokemon.image)

  const cardColor = getTypeColor(pokemon.types[0].type.name)

  console.log()
  const capitalizedName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)

  return (
    <View style={[{backgroundColor:cardColor+90},style.container]} >
      <View style={ style.header}>
        <Text style={{color:"white",fontSize:20,fontWeight:"800"}}>{capitalizedName}</Text>
        <Text style={{ color: "white",fontSize:30,fontWeight:"800" }}>#{pokemon.id}</Text>
      </View>


      <View style={ {flexDirection:"row",justifyContent:"space-between"}}>
        {/* Create a badge, map each type color here and name*/}
        <View style={{flex:1,gap:10,flexWrap:"wrap"}}>
          {pokemon.types.map((type) => (
            <View key={type.type.url} style={{  backgroundColor:getTypeColor(type.type.name),minWidth:"90",padding:10,borderRadius:20}}>
              <Text style={{alignSelf:"center"}}>{ type.type.name}</Text>
            </View>
          ))}
        </View>


        <Image source={{ uri: pokemon.image }} height={100} width={90} style={{padding:"10"}} />

      </View>
    </View>
  )

}
const style = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',

  },
  container: {
    height: 170,
    width: 370,
    borderRadius: 26,
    padding: 20,
    gap:20
  }
})


export default Card
