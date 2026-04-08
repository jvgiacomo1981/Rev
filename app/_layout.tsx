import { Drawer } from 'expo-router/drawer';

export default function TabLayout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Início',
          title: 'Bem-vindo',
        }}
      />
      <Drawer.Screen
        name="form" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Formulário',
          title: 'Entre com seus dados',
        }}
      />
    </Drawer>
  );
}
