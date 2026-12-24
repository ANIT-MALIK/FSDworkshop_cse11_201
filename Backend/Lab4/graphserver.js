import express from 'express';
import { buildSchema } from 'graphql';
import { graphqlHTTP } from 'express-graphql';

const app = express();
const PORT = 3000;

// Student Data
const students = [
    {
        name: "Anit",
        marks: 95,
        rollNo: 101
    },
    {
        name: "Ajit",
        marks: 88,
        rollNo: 102
    }
];

// GraphQL Schema
const schema = buildSchema(`
    type Student {
        name: String
        marks: Int
        rollNo: Int
    }

    type Query {
        getStudents: [Student]
        getStudent(rollNo: Int!): Student
    }
`);

// Resolver Functions
const root = {
    getStudents: () => {
        return students;
    },

    getStudent: ({ rollNo }) => {
        return students.find(student => student.rollNo === rollNo);
    }
};

// Middleware
app.use(express.json());

// GraphQL Handler
app.all('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Routes
app.get("/", (req, res) => {
    res.send("Server is running!");
});

app.get("/api", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the API"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});