export type ProjectCategory =
  | "ventilated"
  | "steel"
  | "aluminum"
  | "railings";

export interface Project {
  name: string;
  location: string;
  year: number;
  image: string;
  category: ProjectCategory;
}

export const projects: Project[] = [
  { name: "Galeria Tower", location: "Krakow, Poland", year: 2018, image: "/images/projects/galeria-tower.jpg", category: "steel" },
  { name: "Liberty Center", location: "Tel Aviv, Israel", year: 2023, image: "/images/projects/liberty-center.jpg", category: "aluminum" },
  { name: "KBP Complex", location: "Krakow, Poland", year: 2023, image: "/images/projects/kbp-complex.jpg", category: "aluminum" },
  { name: "Maison Tower", location: "Tel Aviv, Israel", year: 2022, image: "/images/projects/maison-tower.jpg", category: "ventilated" },
  { name: "Spring Towers", location: "Tel Aviv, Israel", year: 2015, image: "/images/projects/spring-towers.jpg", category: "ventilated" },
  { name: "Sapphire Plaza", location: "Jerusalem, Israel", year: 2022, image: "/images/projects/sapphire-plaza.png", category: "ventilated" },
  { name: "Royal Complex", location: "Tel Aviv, Israel", year: 2017, image: "/images/projects/royal-complex.jpg", category: "railings" },
  { name: "The Edge Plaza", location: "Tel Aviv, Israel", year: 2022, image: "/images/projects/edge-plaza.jpg", category: "railings" },
  { name: "Angel Complex", location: "Wroclaw, Poland", year: 2023, image: "/images/projects/angel-complex.jpg", category: "railings" },
  { name: "Imperial Towers", location: "Tel Aviv, Israel", year: 2023, image: "/images/projects/imperial-towers.jpg", category: "railings" },
  { name: "Nova Center", location: "Jerusalem, Israel", year: 2019, image: "/images/projects/nova-center.jpg", category: "railings" },
  { name: "Golden Plaza", location: "Jerusalem, Israel", year: 2023, image: "/images/projects/golden-plaza.jpg", category: "railings" },
  { name: "Oriental Tower", location: "Tel Aviv, Israel", year: 2021, image: "/images/projects/oriental-tower.jpg", category: "railings" },
  { name: "Crystal Complex", location: "Jerusalem, Israel", year: 2021, image: "/images/projects/crystal-complex.jpg", category: "railings" },
  { name: "Central Tower", location: "Tallinn, Estonia", year: 2015, image: "/images/projects/central-tower.jpg", category: "railings" },
  { name: "Urban Tower", location: "Tartu, Estonia", year: 2019, image: "/images/projects/urban-tower.jpg", category: "railings" },
  { name: "Aqua Complex", location: "Warsaw, Poland", year: 2023, image: "/images/projects/aqua-complex.jpg", category: "railings" },
  { name: "Star Plaza", location: "Tallinn, Estonia", year: 2022, image: "/images/projects/star-plaza.jpg", category: "railings" },
  { name: "Panorama Tower", location: "Tallinn, Estonia", year: 2016, image: "/images/projects/panorama-tower.jpg", category: "railings" },
  { name: "Republic Center", location: "Tallinn, Estonia", year: 2019, image: "/images/projects/republic-center.jpg", category: "railings" },
  { name: "Oasis Plaza", location: "Tallinn, Estonia", year: 2018, image: "/images/projects/oasis-plaza.jpg", category: "railings" },
  { name: "Sunset Plaza", location: "Tallinn, Estonia", year: 2019, image: "/images/projects/sunset-plaza.jpg", category: "railings" },
  { name: "Twin Towers", location: "Tartu, Estonia", year: 2014, image: "/images/projects/twin-towers.jpg", category: "railings" },
  { name: "Harmony Center", location: "Tel Aviv, Israel", year: 2023, image: "/images/projects/harmony-center.jpg", category: "railings" },
];
