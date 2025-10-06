import { ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { JSX, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import * as yup from 'yup';
import { Formik } from 'formik';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

const passwordSchema = yup.object().shape({
  passwordLength: yup
    .number()
    .min(4, 'Should be a minimum of 4 characters')
    .max(16, 'Should be a maximum of 16 characters')
    .required('Length is required')
});

export default function App(): JSX.Element {
  const [password, setPassword] = useState<string>('')
  const [isPassGenerated, setIsPassGenerated] = useState<boolean>(false);
  const [lowerCase, setLowerCase] = useState<boolean>(true);
  const [upperCase, setUpperCase] = useState<boolean>(false);
  const [number, setNumber] = useState<boolean>(false);
  const [symbol, setSymbol] = useState<boolean>(false);

  const generatePassword = (passwordLength: number): void => {
    let charactersKeyWords = '';

    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const digitChars = '0123456789'
    const specialChars = '!@#$%^&*()_+{}|'

    if (upperCase) {
      charactersKeyWords += upperCaseChars;
    }
    if (lowerCase) {
      charactersKeyWords += lowerCaseChars;
    }
    if (number) {
      charactersKeyWords += digitChars;
    }
    if (symbol) {
      charactersKeyWords += specialChars;
    }

    const passwordResult = createPassword(charactersKeyWords, passwordLength);

    setPassword(passwordResult);
    setIsPassGenerated(true);

  }

  const createPassword = (characters: string, passwordLength: number): string => {

    let result = '';
    for (let i = 0; i < passwordLength; i++) {
      const charIndex = Math.round(Math.random() * characters.length);
      result += characters.charAt(charIndex);
    }
    return result;

  }

  const resetPassword = () => {
    setPassword('');
    setIsPassGenerated(false);
    setLowerCase(true);
    setUpperCase(false);
    setNumber(false);
    setSymbol(false);
  }

  return (
    <ScrollView
      keyboardShouldPersistTaps='handled'
    >
      <StatusBar barStyle={'dark-content'} />
      <SafeAreaView
        style={styles.appContainer}
      >
        <View
          style={styles.formContainer}
        >
          <Text style={styles.title}>Password Generator</Text>
          <Formik
            initialValues={{ passwordLength: '' }}
            validationSchema={passwordSchema}
            onSubmit={values => {
              console.log(values);
              generatePassword(parseFloat(values.passwordLength))
            }}
          >
            {({
              values,
              errors,
              touched,
              isValid,
              handleSubmit,
              handleChange,
              handleReset
            }) => {
              return (<>
                <View
                  style={styles.inputWrapper}
                >
                  <View style={styles.inputColumn}>
                    <Text style={styles.heading}>Password Length</Text>
                    {touched.passwordLength && errors.passwordLength && (<Text style={styles.errorText}>{errors.passwordLength}</Text>)}
                    <TextInput
                      style={styles.inputStyle}
                      value={values.passwordLength}
                      onChangeText={handleChange('passwordLength')}
                      placeholder='Ex: 8'
                      keyboardType='numeric'
                    />
                  </View>
                </View>

                <View
                  style={styles.inputWrapper}
                >

                  <Text style={styles.heading}> Include Lowercase</Text>
                  <View>

                    <BouncyCheckbox
                      isChecked={lowerCase}
                      onPress={() => setLowerCase(!lowerCase)}
                      fillColor='#29AB87'
                    />
                  </View>
                </View>

                <View
                  style={styles.inputWrapper}
                >

                  <Text style={styles.heading}> Include Uppercase</Text>
                  <View>

                    <BouncyCheckbox
                      isChecked={upperCase}
                      onPress={() => setUpperCase(!upperCase)}
                      fillColor='#FED85D'
                    />
                  </View>
                </View>

                <View
                  style={styles.inputWrapper}
                >
                  <Text style={styles.heading}> Include Numbers</Text>
                  <View>

                    <BouncyCheckbox
                      isChecked={number}
                      onPress={() => setNumber(!number)}
                      fillColor='#C9A0DC'
                    />
                  </View>
                </View>

                <View
                  style={styles.inputWrapper}
                >
                  <Text style={styles.heading}> Include Symbols</Text>
                  <View>

                    <BouncyCheckbox
                      isChecked={symbol}
                      onPress={() => setSymbol(!symbol)}
                      fillColor='#FC80A5'
                    />
                  </View>
                </View>

                <View style={styles.formActions}>
                  <TouchableOpacity disabled={!isValid} style={styles.primaryBtn} onPress={handleSubmit}>
                    <Text style={styles.primaryBtnTxt}>Generate Password</Text></TouchableOpacity>
                  <TouchableOpacity style={styles.secondaryBtn} onPress={() => {
                    handleReset();
                    resetPassword();
                  }}>
                    <Text style={styles.secondaryBtnTxt}>Reset</Text></TouchableOpacity>
                </View>
              </>);
            }}
          </Formik>
        </View>
        {isPassGenerated ? (<View style={[styles.card, styles.cardElevated]}>
          <Text style={styles.subTitle}>Result:</Text>
          <Text style={styles.description}>Long press to copy</Text>
          <Text style={styles.generatedPassword}  >{password}</Text>
        </View>) : null}
      </SafeAreaView>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
  },
  formContainer: {
    margin: 8,
    padding: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    marginBottom: 15,
  },
  subTitle: {
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 2,
  },
  description: {
    color: '#758283',
    marginBottom: 8,
  },
  heading: {
    fontSize: 15,
    flexGrow: 1
  },
  inputWrapper: {
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputColumn: {
    flexDirection: 'row'
  },
  inputStyle: {
    padding: 8,
    width: '30%',
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#16213e',
  },
  checkbox: {
  },
  errorText: {
    fontSize: 12,
    color: '#ff0d10',
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  primaryBtn: {
    width: 120,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 8,
    backgroundColor: '#5DA3FA',
  },
  primaryBtnTxt: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },
  secondaryBtn: {
    width: 120,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 8,
    backgroundColor: '#CAD5E2',
  },
  secondaryBtnTxt: {
    textAlign: 'center',
  },
  card: {
    padding: 12,
    borderRadius: 6,
    marginHorizontal: 12,
  },
  cardElevated: {
    backgroundColor: '#ffffff',
    elevation: 1,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowColor: '#333',
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  generatedPassword: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 12,
    color: '#000'
  }
})