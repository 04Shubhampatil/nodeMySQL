
import { db } from "../dbConfig.js";

export const getAllUsers = async (req, res) => {
    try {
        const sql = "SELECT * FROM user";
        const [rows] = await db.query(sql);
        return res.json(rows);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "error inside server" });
    }
};

export const adduser = async (req, res) => {
    try {
        const { username, email, age, gender } = req.body;
        if (!username || !email) return res.json({ msg: "username or email must bequired" })
        const [result] = await db.query(`insert into user (username,email,age,gender) values(?,?,?,?)`,
            [username, email, age, gender])
        return res.json({
            success: true,
            insertedId: result.insertId
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "error inside server" });
    }
}

export const update = async (req, res) => {
    const { username, email, age, gender } = req.body;
    const { id } = req.params;

    try {
        const [result] = await db.query(
            "UPDATE user SET email = ?, age = ?, gender = ?, username = ? WHERE id = ?",
            [email, age, gender, username, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.json({
            success: true,
            message: "User updated successfully"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "error inside server" });
    }
};


export const deleteUser = async (req, res) => {
    try {


        const { id } = req.params;
        const [result] = await db.query(`DELETE FROM user WHERE id = ?`, [id]);


        if (result.affectedRows === 0) return res.status(404).json({ message: "User not found" });
        res.json({ message: "User deleted" });



    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "error inside server" });
    }

}