const express = require('express')
const fs = require('fs')
const { json } = require('stream/consumers')
const app = express()
let users = JSON.parse(fs.readFileSync("./data.json", { encoding: "utf-8" }))
/*
*/
app.use(express.json())
app.post("/add-user", (req, res) => {
    let { name, email, age } = req.body
    if (!name) {
        res.json({ message: "name is required" })
        return
    }
    if (!email) {
        res.json({ message: "email is required" })
        return
    }
    if (!age) {
        res.json({ message: "age is required" })
        return
    }
    let exist = users.find((x) => {
        return x.email == email
    })
    if (exist) {
        res.json({ message: "email had already been used" })
        return
    }
    let id = users.length + 1
    users.push({ id, name, email, age })
    fs.writeFileSync("./data.json", JSON.stringify(users))
    res.json({ message: "user added successfully" })
})
app.patch("/update-user-by-id/:id", (req, res) => {
    let { id } = req.params
    let index = users.findIndex((x) => {
        return x.id == id
    })
    if (index == -1) {
        res.json({ message: "user not found" })
        return
    }
    let { name, email, age } = req.body
    name ? users[index].name = name : null
    email ? users[index].email = email : null
    age ? users[index].age == age : null
    if (name == null && email == null && age == null) {
        res.json({ message: "no data sent to be replaced by the old data" })
        return
    }
    fs.writeFileSync("./data.json", JSON.stringify(users))
    res.json({ message: "data updated successfully" })
})
app.delete("/delete-user-by-id", (req, res) => {
    let { userId } = req.query
    if (!userId) {
        let { id } = req.body
        let ExistAndIndex = users.findIndex((x) => {
            return x.id == id
        })
        if (ExistAndIndex == -1) {
            res.json({ message: "user not found" })
            return
        } else {
            users.splice(ExistAndIndex, 1)
            fs.writeFileSync("./data.json", JSON.stringify(users))
            res.json({ message: "deleted successfully" })
            return
        }
    }
    let indexAndExist = users.findIndex((x) => {
        return x.id == userId
    })
    if (indexAndExist == -1) {
        res.json({ message: "user not found" })
        return
    } else {
        users.splice(indexAndExist, 1)
        fs.writeFileSync("./data.json", JSON.stringify(users))
        res.json({ message: "user deleted successfully" })
        return
    }
})
app.get("/get-user-by-name", (req, res) => {
    let { name } = req.query
    if (!name) {
        res.json({ message: "no name is provided" })
        return
    }
    let exist = users.find((x) => {
        return x.name == name
    })
    if (exist) {
        res.json({ message: "user found", exist })
        return
    }
    res.json({ message: "user not found" })
})
app.get("/get-all-users", (req, res) => {
    res.json({ users })
})
app.get("/minAge", (req, res) => {
    let { minAge } = req.query
    if (!minAge) {
        res.json("no min age to filtir at it")
        return
    }
    let validAgedUsers = users.filter((x) => {
        return x.age >= minAge
    })
    if (validAgedUsers && validAgedUsers[0] != undefined) {
        res.json({ message: "ok", validAgedUsers })
        return
    }
    res.json({ message: "no users more than or equal this age" })
})
app.get("/get-user-by-id/:id", (req, res) => {
    let { id } = req.params
    let exist = users.find((x) => {
        return x.id == id
    })
    if (!exist) {
        res.json({ message: "user not found" })
        return
    }
    res.json({ message: "ok", exist })
})
app.listen(3000, () => {
    console.log("server is running on port 3000");
})

/*                         bonus

    if (!strs.length) return "";

    let prefix = strs[0];

    for (let i = 1; i < strs.length; i++) {
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.slice(0, -1);
            if (!prefix) return "";
        }
    }

    return prefix;
-------------------------------------------------------------------------
|             |            |             |            |
V             V            V             V            V
   THE ERD DIGRAM IS INCLUDED IN THE FILE NAMED ERD diagram

*/