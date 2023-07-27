import poster from "./img/wimps_sewardPark_printposter_2023.jpg";

export default function Home() {
    return (
      <section className="home">
        <img className="seward-park" src={poster} />
        wimps_sewardPark_printposter_2023
      <div>
        <hr />
          <h2>Upcomming Shows</h2>
          <ul>
            <li>Wimpsfest: Saturday, Aug 12th @ Seward Park</li>
            <li><a href="https://bumbershoot.com/?utm_adgroup=&device=c&utm_term=bumbershoot%20tickets">Bumbershoot</a>: Saturday, Sept 2nd, @ Seattle Center</li>
          </ul>
          <h3>
            <a href="http://www.bandsintown.com/wimps/start_tracking">Notify me when wimps come to town</a>
          </h3>
            <h4 id="pastShowsBtn"><a href="/pastshows">See Past Shows</a></h4>
      </div>
      </section>
    );
  }
  