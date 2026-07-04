 const { Client } = require('pg');
const bcrypt = require('bcrypt');

const seed = async () => {
    // Database connection
    const client = new Client({ connectionString: process.env.DATABASE_URL });
    await client.connect();

    try {
        // 1. Insert TMCS Club
        const clubRes = await client.query(
            "INSERT INTO clubs (subdomain) VALUES ($1) RETURNING id", ['tmcs']
        );
        const clubId = clubRes.rows[0].id;

        // 2. Hash Password for Admin
        const hashedPassword = await bcrypt.hash('adminpassword123', 10);
        await client.query(
            "INSERT INTO users (club_id, username, password) VALUES ($1, $2, $3)",
            [clubId, 'admin', hashedPassword]
        );

        // 3. Insert 12 Global Members including Roopesh and Uzzam
        const members = [
            'Roopesh', 'Uzzam', 'Alice', 'Hiroshi', 'Mateo', 
            'Fatima', 'Jean', 'Kwame', 'Elena', 'Chen', 
            'Sofia', 'Liam'
        ];
        
        await client.query(
            "INSERT INTO club_data (club_id, data_key, data_value) VALUES ($1, $2, $3)",
            [clubId, 'members', JSON.stringify({ members })]
        );

        console.log("TMCS Club seeded successfully!");
    } catch (err) {
        console.error("Error seeding data:", err);
    } finally {
        await client.end();
    }
};

seed();