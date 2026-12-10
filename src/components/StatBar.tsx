import React from 'react'
import { View ,Text} from 'react-native'
import { ProgressView,Host } from '@expo/ui/swift-ui'

export const StatBar = ({ statName, statValue }: any) => {


  return (
    <View style={{flexDirection:"row",alignItems:"center"}}>
      <Text style={{fontWeight:"800"}}> {statName} </Text>
      <Text style={{fontWeight:"200"}}> {statValue} </Text>
      <Host style={{ width: 220,margin:10}}>
            <ProgressView value={statValue/100} />
      </Host>

    </View>
  )
}
