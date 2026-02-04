import express from 'express';
import { MongoClient, ReturnDocument, ServerApiVersion } from 'mongodb';
import admin from 'firebase-admin';
import fs from 'fs'

const credentials = JSON.parse(
    fs.readFileSync('./credentials.json')
)

admin.initializeApp({
  credential: admin.credential.cert(credentials)
});

const app = express();

app.use(express.json());

let db;

async function connectToDB() {
    const uri =  'mongodb://127.0.0.1:27017';
    
    const client = new MongoClient(uri, {
        serverApi: {
            version: ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true,
        }
    });

    await client.connect();
    
    db = client.db('full-stack-react-db');
}

app.get('/api/cafes/:name', async (req, res) =>{ 
    const { name } = req.params;
    const cafe = await db.collection('cafes').findOne({ name })
    res.json(cafe);
});

app.use(async function(req, res, next) {
    const { authtoken } = req.headers;
    
    if (authtoken) {
        const user = await admin.auth().verifyIdToken(authtoken)
        req.user = user;
        next ();
    } else {
        res.sendStatus(400)
    }
});


app.post('/api/cafes/:name/upvote', async (req, res) => {
    const { name } = req.params;
    const { uid } = req.user;

    const cafe = await db.collection('cafes').findOne({ name });

    const upvoteIds = cafe.upvoteIds || [];
    const canUpvote = uid && !upvoteIds.includes(uid);

    if(canUpvote) {
        const updatedCafe = await db.collection('cafes').findOneAndUpdate({ name }, {
        $inc: { upvotes: 1 } , 
        $push: { upvoteIds: uid } ,
    }, {
        returnDocument: "after",       
    }); 
    res.json(updatedCafe);
    } else {
        res.sendStatus(403);
    }   
})

app.post('/api/cafes/:name/comments', async (req, res) => {
    const { name } = req.params;
    const { postedBy } = req.body;
    const { text } = req.body;
    const newComment = { postedBy, text };

    const updatedCafe = await db.collection('cafes').findOneAndUpdate({ name }, {
        $push: { comments: newComment }
    }, {
        returnDocument: 'after',
    })
    res.json(updatedCafe)
});

async function start() {
    await connectToDB();
    app.listen(8000, () => {
    console.log('Server is running on port 8000');
});
}

start();