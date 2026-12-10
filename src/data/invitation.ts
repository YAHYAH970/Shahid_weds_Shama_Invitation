export interface InvitationDetails {
  bismillahArabic: string;
  bismillahEnglish: string;
  duaPrayer: string;
  hosts: string;
  invitationLead: string;
  groom: {
    name: string;
    urdu: string;
    parentage: string;
  };
  bride: {
    name: string;
    urdu: string;
    parentage: string;
  };
  ceremonyTitle: string;
  date: {
    dayOfWeek: string;
    dayNumber: string;
    daySuffix: string;
    monthYear: string;
    hijri: string;
    isoStart: string;
    isoEnd: string;
    timeDisplay: string;
  };
  venue: {
    name: string;
    addressLines: string[];
    fullAddress: string;
    landmarks: string[];
    googleMapsUrl: string;
  };
  monogram: {
    initials: string;
    coupleTitle: string;
  };
  compliments: string[];
}

export const INVITATION_DETAILS: InvitationDetails = {
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahEnglish: 'In the name of Allah, Most Beneficent, the Most Merciful',
  duaPrayer:
    'May Allah guide this marriage with abundance of understanding, happiness, peace, prosperity and success. Aameen.',
  hosts: 'Mr. & Mrs. Anwar Shaikh',
  invitationLead:
    'request your gracious presence on the auspicious occasion of the Walima Ceremony of their son',
  groom: {
    name: 'Shahid Shaikh',
    urdu: 'شاہد شیخ',
    parentage: 'S/o. Mr. Anwar Shaikh',
  },
  bride: {
    name: 'Shama Khan',
    urdu: 'شمع خان',
    parentage: 'D/o. Mr. Chand Khan',
  },
  ceremonyTitle: 'Dawat-e-Walima',
  date: {
    dayOfWeek: 'Wednesday',
    dayNumber: '23',
    daySuffix: 'rd',
    monthYear: 'December 2026',
    hijri: '13th Rajab 1448 Hijri',
    // 23 Dec 2026 19:00 IST (+05:30)
    isoStart: '2026-12-23T19:00:00+05:30',
    isoEnd: '2026-12-23T23:00:00+05:30',
    timeDisplay: '7:00 PM to 11:00 PM',
  },
  venue: {
    name: 'Madni Baug, Marriage Hall',
    addressLines: [
      'Vaishali Nagar, Amrut Nagar Corner,',
      'Ruby Hospital Lane, Ajit Glass Garden,',
      'Oshiwara, Jogeshwari (W), Mumbai - 400 102.',
    ],
    fullAddress:
      'Madni Baug Marriage Hall, Vaishali Nagar, Amrut Nagar Corner, Ruby Hospital Lane, Ajit Glass Garden, Oshiwara, Jogeshwari (W), Mumbai - 400 102',
    landmarks: [
      'Amrut Nagar Corner',
      'Ruby Hospital Lane',
      'Ajit Glass Garden',
      'Oshiwara, Jogeshwari West',
    ],
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Madni+Baug+Marriage+Hall+Vaishali+Nagar+Oshiwara+Jogeshwari+West+Mumbai+400102',
  },
  monogram: {
    initials: 'SS',
    coupleTitle: 'Shahid & Shama',
  },
  compliments: [
    'Noorn Shaikh',
    'Salman Shaikh',
    'Salim Mujawar',
    'Aslam Shaikh',
    'Nazer Soudagar',
    'Relatives & Friends',
  ],
};
