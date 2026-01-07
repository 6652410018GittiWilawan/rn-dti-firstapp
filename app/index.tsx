import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function index() {
  return (
    <View>
      <Text style={styles.xx}>Welcome to Epstein Island</Text>
      <Text style={styles.yy}>Welcome to Diddy party</Text>
      <Link href="/about" style={styles.zz1}>Go to About Page</Link>
      <Link href="/contact" style={styles.zz2}>Go to Contact Page</Link>
    </View>
  )
}

const styles = StyleSheet.create({
        xx: {
            fontSize: 34,
            color: 'blue',
            fontWeight: 'bold',
            alignItems: 'center',
    },
        yy: {
            fontSize: 34,
            color: 'red',
            fontWeight: 'bold',
            alignItems: 'center',
    },
      zz1: {
            backgroundColor: '#10aaff',
            textAlign: 'center',
            padding: 10,
            margin: 10,
            borderRadius: 5,
    },
     zz2: {
            backgroundColor: '#9999ff',
            textAlign: 'center',
            padding: 10,
            margin: 10,
            borderRadius: 5,
    }
})