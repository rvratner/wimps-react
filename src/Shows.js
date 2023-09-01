export default function Shows({ home }) {
  return (
    <section className="shows">
        <h2>Upcoming Shows</h2>
        <ul>
          <li>Bumbershoot: Saturday, Sept 2nd, @ Seattle Center</li>
        </ul>
        <h3>
          <a href="http://www.bandsintown.com/wimps/start_tracking">Notify me when wimps come to town</a>
        </h3>
        {!home && <h4 id="pastShowsBtn"><a href="/pastshows">See Past Shows</a></h4>}
    </section>
  );
}
