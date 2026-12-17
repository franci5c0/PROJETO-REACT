function VideoCard({ titulo, canal, visualizacoes }) {
    return (
        <div><h3>{titulo}</h3>
        <p>{canal} . {visualizacoes}</p>
        </div>
    );
}

export default VideoCard;