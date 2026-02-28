import type { Station } from '@/types'

export const kelanaJayaStations: Station[] = [
  {
    id: 'KJ1',
    name: 'Gombak',
    lat: 3.231217,
    lng: 101.724426,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ2',
    name: 'Taman Melati',
    lat: 3.219552,
    lng: 101.721897,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ3',
    name: 'Wangsa Maju',
    lat: 3.205714,
    lng: 101.731851,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ4',
    name: 'Sri Rampai',
    lat: 3.199145,
    lng: 101.737309,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ5',
    name: 'Setiawangsa',
    lat: 3.175768,
    lng: 101.735839,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ6',
    name: 'Jelatek',
    lat: 3.167292,
    lng: 101.735314,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ7',
    name: "Dato' Keramat",
    lat: 3.165067,
    lng: 101.731864,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ8',
    name: 'Damai',
    lat: 3.164526,
    lng: 101.72441,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ9',
    name: 'Ampang Park',
    lat: 3.160005,
    lng: 101.719142,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [{ lineId: 'mrt-putrajaya' }],
  },
  {
    id: 'KJ10',
    name: 'KLCC',
    lat: 3.159309,
    lng: 101.713357,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ11',
    name: 'Kampung Baru',
    lat: 3.161376,
    lng: 101.706786,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [
      {
        lineId: 'kl-monorail',
      },
    ],
  },
  {
    id: 'KJ12',
    name: 'Dang Wangi',
    lat: 3.156853,
    lng: 101.701966,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [
      {
        lineId: 'kl-monorail',
      },
    ],
  },
  {
    id: 'KJ13',
    name: 'Masjid Jamek',
    lat: 3.149911,
    lng: 101.697004,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [
      {
        lineId: 'ampang',
      },
      {
        lineId: 'sri-petaling',
      },
    ],
  },
  {
    id: 'KJ14',
    name: 'Pasar Seni',
    lat: 3.142519,
    lng: 101.69537,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [
      {
        lineId: 'mrt-kajang',
      },
    ],
  },
  {
    id: 'KJ15',
    name: 'KL Sentral',
    lat: 3.13408,
    lng: 101.686535,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [
      {
        lineId: 'kl-monorail',
      },
      {
        lineId: 'mrt-kajang',
      },
    ],
  },
  {
    id: 'KJ16',
    name: 'Bangsar',
    lat: 3.127538,
    lng: 101.679097,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ17',
    name: 'Abdullah Hukum',
    lat: 3.118689,
    lng: 101.672907,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ18',
    name: 'Kerinchi',
    lat: 3.115488,
    lng: 101.668513,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ19',
    name: 'Universiti',
    lat: 3.114487,
    lng: 101.661711,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ20',
    name: 'Taman Jaya',
    lat: 3.104041,
    lng: 101.645296,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ21',
    name: 'Asia Jaya',
    lat: 3.104416,
    lng: 101.637756,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ22',
    name: 'Taman Paramount',
    lat: 3.104714,
    lng: 101.623178,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ23',
    name: 'Taman Bahagia',
    lat: 3.110718,
    lng: 101.612726,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ24',
    name: 'Kelana Jaya',
    lat: 3.112395,
    lng: 101.604481,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ25',
    name: 'Lembah Subang',
    lat: 3.111977,
    lng: 101.591346,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ26',
    name: 'Ara Damansara',
    lat: 3.108388,
    lng: 101.586716,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ27',
    name: 'Glenmarie',
    lat: 3.095958,
    lng: 101.590493,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ28',
    name: 'Subang Jaya',
    lat: 3.084942,
    lng: 101.587317,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ29',
    name: 'SS15',
    lat: 3.075691,
    lng: 101.586218,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ30',
    name: 'SS18',
    lat: 3.067123,
    lng: 101.5861,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ31',
    name: 'USJ7',
    lat: 3.054835,
    lng: 101.591941,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ32',
    name: 'Taipan',
    lat: 3.04782,
    lng: 101.590211,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ33',
    name: 'Wawasan',
    lat: 3.035036,
    lng: 101.588138,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ34',
    name: 'USJ21',
    lat: 3.029754,
    lng: 101.58177,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ35',
    name: 'Alam Megah',
    lat: 3.023053,
    lng: 101.572098,
    doorSide: {
      towards_putra_heights: 'right',
      towards_gombak: 'left',
    },
    interchanges: [],
  },
  {
    id: 'KJ36',
    name: 'Subang Alam',
    lat: 3.009698,
    lng: 101.572053,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [],
  },
  {
    id: 'KJ37',
    name: 'Putra Heights',
    lat: 2.996118,
    lng: 101.575617,
    doorSide: {
      towards_putra_heights: 'left',
      towards_gombak: 'right',
    },
    interchanges: [
      {
        lineId: 'sri-petaling',
      },
    ],
  },
]
