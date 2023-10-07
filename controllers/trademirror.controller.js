const db = require("../models");
const TradeMirror = db.TradeMirror;
const Op = db.Sequelize.Op;

exports.savingTrade = async (req, res) => {
    try {
        let reqBody = req.body;
        reqBody.ordertype = reqBody.ordertype.toUpperCase();
        // Define the required fields and their expected data types
        const requiredFields = {
            tradingsymbol: 'string',
            lotsize: 'number',
            orderticketno: 'number',
            ordertype: 'string',
            tradeopenprice: 'number',
        };

        // Check if all required fields are present in the request body
        const missingFields = Object.keys(requiredFields).filter(
            (field) => !reqBody[field] || typeof reqBody[field] !== requiredFields[field]
        );

        if (missingFields.length > 0) {
            return res.status(400).json({
                error: `Missing or invalid type in required fields: ${missingFields.join(', ')}`,
            });
        }
        // Create a new trade mirror record using data from the request body
        const tradeMirror = await TradeMirror.create(reqBody);

        res.status(201).json({ data: tradeMirror });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Server error :' + error });
    }
}

exports.getAllTrades = async (req, res) => {
    try {
        const { isTraded } = req.params;

        let queryOptions = {};

        if (isTraded !== undefined) {
            // If "isTraded" is provided in the route parameter, filter by it
            queryOptions = {
                where: { istraded: isTraded === 'false' ? false : true },
            };
        }

        // Retrieve data based on the query options
        const tradeMirrorData = await TradeMirror.findAll(queryOptions);

        res.status(200).json({ data: tradeMirrorData });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Server error' });
    }

}

exports.updateData = async (req, res) => {
    try {
        const { tradeOpenPrice } = req.params;

        const updateFields = {};

        if (req.body.istraded !== undefined) {
            updateFields.istraded = req.body.istraded;
        }

        if (req.body.isclosed !== undefined) {
            updateFields.isclosed = req.body.isclosed;
        }

        if (req.body.isclosedbymaster !== undefined) {
            updateFields.isclosedbymaster = req.body.isclosedbymaster;
        }

        // Update the record matching the provided TradeOpenPrice
        const [updatedCount] = await TradeMirror.update(updateFields, {
            where: { tradeopenprice: tradeOpenPrice },
        });

        if (updatedCount === 0) {
            return res.status(200).json({ message: 'record not found' });
        }
        res.status(200).json({ message: 'updated successfully' });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Server error' });
    }
}
