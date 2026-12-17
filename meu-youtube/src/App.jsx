import VideoCard from './VideoCard';

function App() {
  return (
    <div>
      <h1>Meu Youtube</h1>
      <input type="text" placeholder="Pesquisar..." />

      <VideoCard
      titulo="Aprendendo React do zero"
      canal= "Dev Iniciante"
      visualizacoes= "10.000 visualizações"
      />
      <VideoCard
      titulo="Gameplay Insana"
      canal="Gamer Pro"
      visualizacoes="1.000.000 visualizações"
      />
    </div>
  );
}

export default App;