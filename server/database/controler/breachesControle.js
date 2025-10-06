const axios = require('axios');
const db = require('../index');

module.exports = {
    fetchAndStoreBreaches: async (req, res) => {
        try {


            const { email } = req.query;
            if (!email) {
                return res.status(400).json({ error: 'Email query parameter is required' });
            }

            const existingBreaches = await db.breaches.findAll({ where: { email: email } });
            if (existingBreaches.length > 0) {
                return res.status(200).json({ message: 'Breaches fetched successfully', breaches: existingBreaches });
            }

            const params = new URLSearchParams();
            params.append('check', email);

            const response = await axios.get('https://leakcheck.net/api/public', { params });
            const data = response.data;
            const breach = await db.breaches.create({
                  success: data.success ?? false,
                  email: email,
                  found: data.found ?? 0,
                  fields: data.fields ?? [],
                  sources: data.sources ?? []
             });
             const results = await db.breaches.findAll({ where: { email: email } });
        res.status(200).json({ message: 'Breaches fetched successfully', breaches: results });

           
        } catch (error) {
            console.error('Error fetching or saving breach data:', error);
            res.status(200).json({ error: 'An error occurred while fetching breach data' });
        }

       
    }
};