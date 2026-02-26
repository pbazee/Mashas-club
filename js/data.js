const MASHA_DATA = {
    studios: [
        { id: 's1', name: 'Westlands Pro Suite', location: 'Nairobi', rate: 4500, image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200', description: 'Premium recording suite with vintage analog gear.' },
        { id: 's2', name: 'Karen Creator Hub', location: 'Nairobi', rate: 5500, image: 'https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?q=80&w=1200', description: 'Modern creative space perfect for podcasts and acoustic sessions.' },
        { id: 's3', name: 'Kilimani Sound Lab', location: 'Nairobi', rate: 3800, image: 'https://images.unsplash.com/photo-1559732277-7453b141e3a1?q=80&w=1200', description: 'Efficient production lab focused on electronic music and mixing.' },
        { id: 's4', name: 'Industrial Area Live', location: 'Nairobi', rate: 6000, image: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&w=1200', description: 'Large warehouse-style studio for full band recordings and live sets.' },
        { id: 's5', name: 'Mombasa Ocean Waves', location: 'Mombasa', rate: 5000, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200', description: 'Breathtaking beachfront studio with inspiration in every wave.' }
    ],
    artists: [
        {
            id: 1, name: 'Bien', genre: 'Afropop', followers: '1.2M',
            image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800', verified: true,
            bio: 'Lead vocalist of Sauti Sol, now taking the solo stage by storm with soulful African rhythms.',
            hourlyRate: 85000, availability: 'Available this week'
        },
        {
            id: 2, name: 'Nyashinski', genre: 'Hip Hop / R&B', followers: '1.8M',
            image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=800', verified: true,
            bio: 'The GOAT of Kenyan hip hop. Crafting timeless hits that resonate across generations.',
            hourlyRate: 120000, availability: 'Fully booked'
        },
        {
            id: 3, name: 'Bensoul', genre: 'Soul/Fusion', followers: '950K',
            image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=800', verified: true,
            bio: 'Multi-instrumentalist and songwriter extraordinaire. The king of good vibes and mellow tunes.',
            hourlyRate: 65000, availability: 'Available this week'
        },
        {
            id: 4, name: 'Njerae', genre: 'Indie Soul', followers: '150K',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800', verified: true,
            bio: 'The voice of a generation. Mixing indie vibes with traditional soul for a unique sonic experience.',
            hourlyRate: 45000, availability: 'Available this week'
        },
        {
            id: 5, name: 'Wakadinali', genre: 'Gengetone / Drill', followers: '850K',
            image: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?q=80&w=800', verified: true,
            bio: 'Bringing the raw energy of the streets to the global stage. Drill pioneers in East Africa.',
            hourlyRate: 55000, availability: 'Fully booked'
        },
        {
            id: 6, name: 'Xenia Manasseh', genre: 'Neo-Soul', followers: '250K',
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800', verified: true,
            bio: 'Ethereal vocals and soulful storytelling. A rising star in the global R&B scene.',
            hourlyRate: 40000, availability: 'Available this week'
        }
    ],
    videos: [
        { id: 'v1', title: 'The Making of Midnight', artist: 'Bien', price: 299, locked: true, thumbnail: 'https://images.unsplash.com/photo-1514320298324-ee7c10b7848e?q=80&w=1000' },
        { id: 'v2', title: 'Shin City Live: Nairobi', artist: 'Nyashinski', price: 0, locked: false, thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000' },
        { id: 'v3', title: 'Acoustic Sessions 04', artist: 'Njerae', price: 299, locked: true, thumbnail: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1000' },
        { id: 'v4', title: 'Studio Flow: Drill Edition', artist: 'Wakadinali', price: 299, locked: true, thumbnail: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=1000' }
    ],
    user: {
        role: 'user',
        name: 'Masha Jones',
        wallet: 12500,
        loyalty: 1450,
        recentBookings: [
            { id: 'b1', studio: 'Karen Creator Hub', date: '2024-03-20', amount: 5500 },
            { id: 'b2', studio: 'Westlands Pro Suite', date: '2024-03-15', amount: 4500 }
        ]
    },
    admin: {
        role: 'admin',
        name: 'System Admin',
        totalRevenue: 2840500,
        activeUsers: 1420,
        bookingsToday: 24
    }
};
