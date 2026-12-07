export default function Shows({ home }) {
  return (
    <section className="shows">
      <h4>
        <a href="http://www.bandsintown.com/wimps/start_tracking">
          Notify me when wimps come to town
        </a>
      </h4>
      {!home && (
        <h4 id="pastShowsBtn">
          <a href="/pastshows">See Past Shows</a>
        </h4>
      )}
    </section>
  );
}
