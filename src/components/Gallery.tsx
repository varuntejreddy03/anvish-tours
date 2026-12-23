import { Backdrop } from './Backdrop';

// Real group photographs shared by the client (December 2026), orientation corrected.
const groups = [
  ['group-01', 'River rafting day with our group'],
  ['group-02', 'Group tour at Mysuru Palace'],
  ['group-03', 'Campfire night on tour'],
  ['group-04', 'Exploring Hampi with our student group'],
  ['group-05', 'Group photo in the gardens'],
  ['group-06', 'School group at Charminar, Hyderabad'],
  ['group-07', 'Group visit to the cathedral'],
  ['group-08', 'Students at a historic fort'],
  ['group-09', 'On board a group boat ride'],
  ['group-10', 'Family group at a historic gateway'],
  ['group-11', 'Group time under the trees'],
  ['group-12', 'Meeting the elephants on tour'],
] as const;

export const Gallery = () => (
  <section className="has-bg section gallery" id="gallery">
    <Backdrop img="people" />
    <div className="wrap">
      <h2 data-split>Our groups <em>on tour</em></h2>
      <p className="gallery-note">School, family and community groups who travelled with Anvish Tours.</p>
      <ul className="gallery-grid" data-stagger>
        {groups.map(([img, caption]) => (
          <li key={img}>
            <figure>
              <img src={`/assets/images/groups/${img}.webp`} alt={caption} loading="lazy" width="1200" height="800" />
              <figcaption>{caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
