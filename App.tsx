import { StyleSheet, View } from 'react-native'
import React from 'react'
import TodoApp from './src/components/TodoApp'

const App = () => {
  return (
    <View style = {styles.container}>
      <TodoApp/>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    marginTop: 80,
    padding: 20,
    flex: 1
  }
})