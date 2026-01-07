import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function about() {
  return (
    <View>
      <Text style={styles.ab}>about</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  ab: {
    fontSize: 34,
    color: 'green',
    fontWeight: 'bold',
    alignItems: 'center',
  }
})