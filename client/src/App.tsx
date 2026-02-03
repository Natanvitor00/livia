import { Route, Switch } from "wouter";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Dashboard from "./pages/Dashboard";
import Catalogo from "./pages/Catalogo";
import DetalheProduto from "./pages/DetalheProduto";
import Carrinho from "./pages/Carrinho";
import Rastreamento from "./pages/Rastreamento";
import FormasEnvios from "./pages/FormasEnvios";
import Comocomprar from "./pages/Comocomprar";
import NotFound from "./pages/NotFound";



function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/cadastro" component={Cadastro} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/catalogo" component={Catalogo} />
      <Route path="/produto/:id" component={DetalheProduto} />
      <Route path="/carrinho" component={Carrinho} />
      <Route path="/rastreamento" component={Rastreamento} />
      <Route path="/formas-envios" component={FormasEnvios} />
      <Route path="/como-comprar" component={Comocomprar} />
      <Route component={NotFound} />
    </Switch>
  );
}



function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <Router />
    </ThemeProvider>
  );
}



export default App;
