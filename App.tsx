import React, {useState} from 'react';
import { Modal, StyleSheet, Text, Pressable, View} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const App = () => {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.centeredView}>
        <Modal
          animationType="none"
          transparent={false}
          visible={modalVisible}
          onRequestClose={() => { // on hardware back button 
            setModalVisible(!modalVisible);
          }}>
          <View>
            <View style={styles.modalView}>
              <Text>This is modal...</Text>
              <Pressable
                onPress={() => setModalVisible(!modalVisible)}>
                <Text style={styles.buttonClose}>Close</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
        <Pressable
          onPress={() => setModalVisible(true)}>
          <Text>Show modal message</Text>
        </Pressable>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    marginTop: 100,
    backgroundColor: 'white',
    padding: 35,
    alignItems: 'center',
    justifyContent: 'flex-start'
  },
  buttonClose: {
    fontWeight: 'bold',
  },
});

export default App