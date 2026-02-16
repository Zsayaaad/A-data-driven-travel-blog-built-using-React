import Contact from "./components/Contact";
import Joke from "./components/Joke";
import Entry from "./components/Entry";
import { Header } from "./components/Header";
// import jokesData from "./jokesData";
import data from "./data";

export const App = () => {
  return (
    <>
      <Header />
      <main className="container">
        {data.map((item) => (
          <Entry
            key={item.id}
            // img={item.img}
            // title={item.title}
            // country={item.country}
            // googleMapsLink={item.googleMapsLink}
            // dates={item.dates}
            // text={item.text}
            {...item}
          />
        ))}
      </main>
    </>
  );
};

// const App = () => {
//   /**
//    * Challenge: manually turn this string array into an array of
//    * JSX elements by surrounding each ninja turtle with an <h2> element
//    */

//   const ninjaTurtles = ["Donatello", "Michelangelo", "Rafael", "Leonardo"];

//   const JSX = ninjaTurtles.map((item) => <h2>{item}</h2>);

//   return <main>{JSX}</main>;
// };

// const App = () => {
//   return (
//     <>
//       <Header />
//       <main className="container">
//         <Entry
//           img={{ src: "/images/Rectangle 77.png", alt: "Mount Fuji" }}
//           title="Mount Fuji"
//           country="Japan"
//           googleMapsLink="https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu"
//           dates="12 Jan, 2021 - 24 Jan, 2021"
//           text="Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists."
//         />
//         <Entry
//           img={{ src: "/images/Rectangle 77.png", alt: "Mount Fuji" }}
//           title="Mount Fuji"
//           country="Japan"
//           googleMapsLink="https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu"
//           dates="12 Jan, 2021 - 24 Jan, 2021"
//           text="Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists."
//         />
//         <Entry
//           img={{ src: "/images/Rectangle 77.png", alt: "Mount Fuji" }}
//           title="Mount Fuji"
//           country="Japan"
//           googleMapsLink="https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu"
//           dates="12 Jan, 2021 - 24 Jan, 2021"
//           text="Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists."
//         />
//       </main>
//     </>
//   );
// };

// function App() {
//   return (
//     <div className="contacts">
//       <Contact
//         img="/images/felix.png"
//         name="Felix"
//         phone="(212) 555-4567"
//         email="thecat@hotmail.com"
//       />
//       <Contact
//         img="/images/mr-whiskerson.png"
//         name="Mr. Wilkerson"
//         phone="(212) 555-1234"
//         email="mr.whiskaz@catnap.meow"
//       />
//       <Contact
//         img="/images/fluffykins.png"
//         name="Fluffykins"
//         phone="(212) 555-2345"
//         email="fluff@me.com"
//       />
//       <Contact
//         img="/images/pumpkin.png"
//         name="Pumpkin"
//         phone="(0800) CAT KING"
//         email="pumpkin@scrimba.com"
//       />
//     </div>
//   );
// }

// function App() {
//   return (
//     <main>
//       <Joke
//         // setup="I got my daughter a fridge for her birthday."
//         punchline="I can't wait to see her face light up when she opens it."
//         upvote={10}
//         comments={[{ author: "", text: "", title: "" }]}
//         isPun={true}
//       />
//       <Joke
//         setup="How did the hacker escape the police?"
//         punchline="He just ransomware!"
//         isPun={true}
//       />
//       <Joke
//         setup="Why don't pirates travel on mountain roads?"
//         punchline="Scurvy."
//         isPun={true}
//       />
//       <Joke
//         setup="Why do bees stay in the hive in the winter?"
//         punchline="Swarm."
//         isPun={true}
//       />
//       <Joke
//         setup="What's the best thing about Switzerland?"
//         punchline="I don't know, but the flag is a big plus!"
//         isPun={true}
//       />
//     </main>
//   );
// }
// export const App = () => {
//   const jokesElements = jokesData.map((jokeObject) => (
//     <Joke setup={jokeObject.setup} punchline={jokeObject.punchline} />
//   ));

//   return <main>{jokesElements}</main>;
// };

export default App;
