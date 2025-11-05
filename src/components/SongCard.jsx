export default function SongCard({ title, author, imageUrl }) {
  return (
    <div className="song">
      <img src={imageUrl} alt={title} className="song-image" />
      <div className="song-content">
        <div>
          <h2 className="song-title">{title}</h2>
          <p className="song-author">{author}</p>
        </div>
        <div className="song-btn">| |</div>
      </div>
    </div>
  );
}
