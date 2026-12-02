export type Specialist = {
  name: string
  title: string
  rating: number
  photo: string
  bio: string
}

export const SPECIALISTS: Specialist[] = [
  {
    name: 'Samar Teiba',
    title: 'Senior Hairstylist | Hair Color Specialist | Makeup Artist',
    rating: 5.0,
    photo: '/specialists/samar.png',
    bio: "With over a decade of experience in the beauty industry, Samar is a highly skilled hairstylist and makeup artist known for her creativity, precision, and passion for beautiful transformations. Professionally trained in advanced hair coloring and styling techniques through renowned international brands, including L'Oréal Professionnel, Keune, and Schwarzkopf, she brings extensive expertise to every service. Samar specializes in Balayage, Highlights, Ombré, Color Corrections, Bridal Hairstyles, Hollywood Waves, and professional makeup for weddings and special occasions. Her expertise also extends to advanced hair treatments and personalized beauty consultations. With an artistic eye and meticulous attention to detail, Samar is dedicated to creating elegant, customized looks that enhance each client's natural beauty and confidence.",
  },
  {
    name: 'Muna Sherpa',
    title: 'All-Round Beautician | Beauty & Wellness Specialist',
    rating: 5.0,
    photo: '/specialists/muna.png',
    bio: 'With 4 years of professional experience in the UAE beauty industry, Muna brings a gentle touch, attention to detail, and a passion for personalized beauty care. Having developed her expertise in established salons across Abu Dhabi, she specializes in professional Manicures, Pedicures, Gel Polish, Waxing, Facials, and Eyebrow Treatments. Her skills also extend to Hair Spa and Japanese Scalp Spa treatments, offering clients a relaxing experience that combines beauty, wellness, and self-care. Known for her caring approach and dedication to client satisfaction, Muna believes that the most rewarding part of her work is seeing every client leave feeling refreshed, beautiful, and confident.',
  },
  {
    name: 'Devi Gajnayake',
    title: 'Senior Nail Artist | Beauty Specialist',
    rating: 5.0,
    photo: '/specialists/devi.png',
    bio: 'With 6 years of professional experience in the beauty industry, Devi brings creativity, precision, and a passion for perfection to every service. Holding NVQ Level 4 qualifications in Nail Technology, Hairdressing, and Beauty Therapy from Sri Lanka, she has developed her expertise through experience in established salons across Sri Lanka and the UAE. Devi specializes in Gel and Acrylic Extensions, French Manicures, Chrome and Cat-Eye Nails, and intricate Nail Art. Her expertise also extends to hairstyling and professional facial treatments. Dedicated to exceptional results, Devi believes that every detail matters in creating beautiful nails and helping every client feel confident and elegant.',
  },
  {
    name: 'Sadaf Shazadi',
    title: 'Professional Massage Therapist | Beauty & Wellness Specialist',
    rating: 5.0,
    photo: '/specialists/sadaf.png',
    bio: "With 8 years of professional experience in the UAE beauty and wellness industry, including 7 years in Dubai and 1 year in Sharjah, Sadaf brings extensive hands-on experience and a passion for relaxation, beauty, and personalized care. Professionally trained in massage therapy, facial treatments, and organic hair and beauty treatments, she specializes in deep tissue massage, hot oil massage, and a variety of relaxing body therapies. As an all-round beauty specialist, Sadaf combines her knowledge of skincare and wellness with personalized treatments tailored to each client's needs. With a gentle approach and attention to detail, she is dedicated to creating a relaxing and rejuvenating experience, helping every client feel refreshed, pampered, and beautifully cared for.",
  },
]

export const SPECIALIST_NAMES = SPECIALISTS.map((s) => s.name)
