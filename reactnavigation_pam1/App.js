import React, { useState, useRef, useEffect } from 'react';
import {
  Text,
  SafeAreaView,
  StyleSheet,
  Button,
  Image,
  Pressable,
  TextInput,
  FlatList,
  View,
  Modal,
  Alert,
 
  Animated,
} from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


const AnimatedButton = ({ onPress, children, style, textStyle }) => {
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable 
      onPress={onPress} 
      onPressIn={handlePressIn} 
      onPressOut={handlePressOut}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleValue }] }]}>
        <Text style={textStyle}>{children}</Text>
      </Animated.View>
    </Pressable>
  );
};


const Inicio = () => {
  const navigation = useNavigation();
 
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      delay: 200,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);


  const listaNavegacao = [
    { title: '1 - Caneta preta', screen: 'Primeira Tela' },
    { title: '2 - Tela de login', screen: 'Segunda Tela' },
    { title: '3 - Ranking de Carros', screen: 'Terceira Tela' },
    { title: '4 - Frase motivacional', screen: 'Quarta Tela' },
    { title: '5 - Créditos', screen: 'Quinta Tela' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Escolha uma tela para navegar:</Text>
      <Animated.View style={{ opacity: fadeAnim, width: '100%', alignItems: 'center' }}>
        {listaNavegacao.map((item, index) => (
          <AnimatedButton
            key={index}
            onPress={() => navigation.navigate(item.screen)}
            
            style={styles.botao} 
            textStyle={styles.botaoTexto}
          >
            {item.title}
          </AnimatedButton>
        ))}
      </Animated.View>
    </SafeAreaView>
  );
};

const SegundaTela = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.subtitulo}>Caneta preta, caneta preta, tá marcada com a minha letra.</Text>
      <Image source={require('./assets/caneta.png')} style={styles.imageFull} />
    </SafeAreaView>
  );
};

const TerceiraTela = () => {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagemSenha, setMensagemSenha] = useState('');

  const usuarios = [
    'Manoel_Gomes777',
    'Dudu_VimTrabalharNoCruzeiro',
    'xinternetruimx',
    'divo_demilhoes',
    'Candidato_taxadd',
    'Comandante_Wows',
    'Flavio_Caça_Rato',
    'Hello World',
    'lirili_larila',
  ];

  const gerarMensagemSenha = () => {
    if (!nome || !senha) {
      setMensagemSenha('Por favor, preencha todos os campos!');
      return;
    }

    const nomeAleatorio = usuarios[Math.floor(Math.random() * usuarios.length)];
    setMensagemSenha(`Essa senha já pertence ao usuário ${nomeAleatorio}.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.subtitulo}>Acesso à Conta</Text>
      
      <TextInput
        style={styles.input}
        onChangeText={setNome}
        value={nome}
        placeholder="Digite seu nome (ou email)"
        placeholderTextColor="#95A5A6"
      />
      <Text style={styles.label}>{nome !== '' ? `Usuário: ${nome}` : 'Aguardando nome...'}</Text>

      <TextInput
        style={styles.input}
        onChangeText={setSenha}
        value={senha}
        placeholder="Digite a senha"
        secureTextEntry
        placeholderTextColor="#95A5A6"
      />

      <AnimatedButton 
        onPress={gerarMensagemSenha} 
        style={styles.botaoPrimario} 
        textStyle={styles.botaoPrimarioTexto}
      >
        Fazer Login
      </AnimatedButton>

      {mensagemSenha ? <Text style={styles.mensagem}>{mensagemSenha}</Text> : null}
    </SafeAreaView>
  );
};

const QuartaTela = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const Carros = [
    { id: '10º', title: 'Corolla', caminho: require('./assets/corolla.png'), desc: 'Corolla é carro de quem deu certo nessa vida, bem legal.' },
    { id: '9º', title: 'Renault Kwid', caminho: require('./assets/kwid.png'), desc: 'Péssimo carro, mas é legal de erguer a antena e sair correndo. "Kwid na rua, antena pra lua"' },
    { id: '8º', title: 'Gol', caminho: require('./assets/gol.png'), desc: 'Extremamente versátil. Gol quadrado > Gol bolinha.' },
    { id: '7º', title: 'Van', caminho: require('./assets/tmjemersonevinicius.png'), desc: 'Desde solucionar mistérios até traficar metanfetamina, a van serve pra tudo.' },
    { id: '6º', title: 'Jeep Renegade', caminho: require('./assets/jeep.png'), desc: 'Tendência entre tias de cabelo loiro que não sabem estacionar.' },
    { id: '5º', title: 'Civic', caminho: require('./assets/civic.png'), desc: 'Ou é Uber ou é rebaixado.' },
    { id: '4º', title: 'Octane (Rocket League)', caminho: require('./assets/octane.png'), desc: 'O carro mais tryhard do Rocket League.' },
    { id: '3º', title: 'Peugeot 206', caminho: require('./assets/peugeot.png'), desc: 'Dono triste, mecânico feliz.' },
    { id: '2º', title: 'Fusca azul', caminho: require('./assets/pngegg.png'), desc: 'Fusca azul passando em frente à escola = bomba nuclear armada.' },
    { id: '1º', title: 'FIAT UNO', caminho: require('./assets/uno.png'), desc: 'Simplesmente a primazia dentre as coisas feitas pelo homem.' },
  ];


  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const ItemCarro = ({ item, index }) => (
    
    <Animated.View style={[styles.itens, { 
      opacity: fadeAnim, 
      transform: [{ 
        translateY: fadeAnim.interpolate({
          inputRange: [0, 1],
         
          outputRange: [10, 0], 
        }) 
      }] 
    }]}>
      <Text style={styles.cardRank}>{item.id}</Text>
      <Text style={styles.cardTitle}>{item.title}</Text>
      
      <Image source={item.caminho} style={styles.img} />
      
      <AnimatedButton
        onPress={() => {
          setSelectedItem(item);
          setModalVisible(true);
        }}
       
        style={styles.botaoTerciario} 
        textStyle={styles.botaoTerciarioTexto}
      >
        DESCRIÇÃO
      </AnimatedButton>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.rankingContainer}>
      <FlatList
        data={Carros}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => <ItemCarro item={item} index={index} />}
      />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal fechado.');
          setModalVisible(false);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>
              {selectedItem?.desc || 'Descrição não disponível'}
            </Text>
            <AnimatedButton
              onPress={() => setModalVisible(false)}
              style={styles.botaoFechamento}
              textStyle={styles.botaoPrimarioTexto}
            >
              Fechar
            </AnimatedButton>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};


const QuintaTela = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [frase, setFrase] = useState('');
  
  const frasesMotivacionais = [
    'O talento tá  no sangue, só falta circular.',
    'Porque tentar até amanhã se você pode desistir hoje?',
    'Você é mais incapaz do que imagina.',
    'Ta faltando vitamina T, talento.',
    'Um problema de cada vez, começando pelo seu nascimento',
    'Menos foco, mais ansiedade',
    'Hoje a força de vontade venceu, vontade de não fazer nada',
    'Se a beleza fosse o sol, você seria a lua',
  ];

  const mostrarFraseAleatoria = () => {
    const index = Math.floor(Math.random() * frasesMotivacionais.length);
    setFrase(frasesMotivacionais[index]);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Motivação do Dia</Text>
      <View style={styles.centerButtonContainer}>
        <AnimatedButton 
          onPress={mostrarFraseAleatoria} 
          style={styles.botaoPrimario} 
          textStyle={styles.botaoPrimarioTexto}
        >
          Mostrar Frase
        </AnimatedButton>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal fechado.');
          setModalVisible(false);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={[styles.modalText, {fontSize: 20, fontWeight: 'bold'}]}>{frase}</Text>
            <AnimatedButton
              onPress={() => setModalVisible(false)}
              style={styles.botaoFechamento}
              textStyle={styles.botaoPrimarioTexto}
            >
              Entendido
            </AnimatedButton>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const SextaTela = () => {
  // Animação para fade-in dos créditos
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.creditosContainer, { opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [50, 0],
      }) }] }]}>
        <View style={styles.creditos}>
          <Text style={styles.tituloCredito}>DESENVOLVIDO POR:</Text>
          <Text style={styles.nomeCredito}>Samuel Rodrigues</Text>
          <Text style={styles.nomeCredito}>Luiz Gustavo</Text>
        </View>
      </Animated.View>
    </SafeAreaView>
  )
};

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Tela Original"
        screenOptions={{
          headerStyle: {
            backgroundColor: CORES.PRIMARIA, // Azul escuro para o cabeçalho
          },
          headerTintColor: CORES.TEXTO_CLARO, // Cor clara para o texto
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="Tela Original" component={Inicio} options={{ title: 'Menu Principal' }} />
        <Stack.Screen name="Primeira Tela" component={SegundaTela} />
        <Stack.Screen name="Segunda Tela" component={TerceiraTela} options={{ title: 'Tela de Login' }} />
        <Stack.Screen name="Terceira Tela" component={QuartaTela} options={{ title: 'Ranking de Carros' }} />
        <Stack.Screen name="Quarta Tela" component={QuintaTela} options={{ title: 'Frase Motivacional' }} />
        <Stack.Screen name="Quinta Tela" component={SextaTela} options={{ title: 'Créditos' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const CORES = {
  PRIMARIA: '#1E3A8A',     
  SECUNDARIA: '#86e9edff',   
  FUNDO: '#F1F5F9',        
  CARD: '#FFFFFF',
  TEXTO_ESCURO: '#1F2937',
  TEXTO_CLARO: '#E0F2FE',
  ERRO: '#EF4444',
};

const styles = StyleSheet.create({
 
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: CORES.FUNDO, 
    padding: 20,
  },
  rankingContainer: { 
    flex: 1,
    backgroundColor: CORES.FUNDO,
  },
  

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: CORES.TEXTO_ESCURO,
    marginBottom: 20,
    marginTop: 10,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: '600',
    color: CORES.TEXTO_ESCURO,
    marginBottom: 20,
  },
  

  imageFull: {
    width: '100%', 
    height: '60%', 
    resizeMode: 'contain',
    marginTop: 20,
  },


  botao: {
    width: 250, 
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    
    backgroundColor: CORES.PRIMARIA, 
    borderRadius: 10,
    marginVertical: 8,
    elevation: 4,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  botaoTexto: {
    fontSize: 18,
    fontWeight: '700',
    color: CORES.TEXTO_CLARO, 
    textTransform: 'uppercase',
  },
  
  
  botaoPrimario: {
    width: '100%',
    height: 60, 
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: CORES.PRIMARIA,
    borderRadius: 10, 
    marginTop: 20,
    elevation: 5,
  },
  botaoPrimarioTexto: {
    color: CORES.TEXTO_CLARO,
    fontWeight: 'bold',
    fontSize: 18,
  },

 
  botaoTerciario: {
    width: 350, 
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3B82F6', 
    borderRadius: 6,
    marginVertical: 10,
    elevation: 3,
    alignSelf: 'center', 
  },
  botaoTerciarioTexto: {
    color: CORES.CARD,
    fontWeight: '600',
    fontSize: 15,
  },

 
  botaoFechamento: {
    width: '100%', 
    height: 60, 
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: CORES.ERRO,
    borderRadius: 10, 
    marginTop: 20,
  },

  
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB', 
    padding: 15,
    marginVertical: 10,
    width: '90%',
    backgroundColor: CORES.CARD,
    borderRadius: 8,
    color: CORES.TEXTO_ESCURO,
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 5,
  },
  mensagem: {
    marginTop: 15,
    color: CORES.ERRO,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
    paddingHorizontal: 20,
  },

 
  itens: {
    backgroundColor: CORES.CARD,
    borderRadius: 12,
    marginVertical: 10, 
    marginHorizontal: 15,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  cardRank: {
    fontSize: 32,
    fontWeight: '900', 
    color: CORES.SECUNDARIA,
    marginBottom: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: CORES.TEXTO_ESCURO,
    marginBottom: 10,
  },
  img: {
    width: '90%',
    height: 140,
    resizeMode: 'contain',
    marginVertical: 10,
    borderRadius: 6,
  },


  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: CORES.CARD,
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
    width: '85%',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    color: CORES.TEXTO_ESCURO,
    fontSize: 18,
  },
  

  creditosContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  creditos: {
    backgroundColor: CORES.PRIMARIA,
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: CORES.PRIMARIA,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 12,
  },
  tituloCredito: {
    fontSize: 20,
    fontWeight: 'bold',
    color: CORES.TEXTO_CLARO,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  nomeCredito: {
    fontSize: 28,
    fontWeight: '900',
    color: CORES.SECUNDARIA,
    marginTop: 5,
    letterSpacing: 1,
  },
});