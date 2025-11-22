const express = require("express");
const StellarSdk = require("stellar-sdk");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = new StellarSdk.Server("https://horizon-testnet.stellar.org");

// Basit in-memory kullanıcı veritabanı (gerçek uygulamada MongoDB/PostgreSQL kullanılmalı)
const users = [];

// Basit şifre hash fonksiyonu (gerçek uygulamada bcrypt kullanılmalı)
const hashPassword = (password) => {
    // Basit hash - gerçek uygulamada bcrypt kullanın
    return Buffer.from(password).toString('base64');
};

const comparePassword = (password, hashedPassword) => {
    return hashPassword(password) === hashedPassword;
};

// Kullanıcı Kayıt Endpoint'i
app.post("/api/auth/register", async (req, res) => {
    try {
        const { walletAddress, name, email, phone, company, password } = req.body;

        // Validasyon
        if (!walletAddress || !name || !email || !password) {
            return res.status(400).json({ 
                error: "Cüzdan adresi, isim, email ve şifre zorunludur" 
            });
        }

        // Şifre uzunluk kontrolü
        if (password.length < 6) {
            return res.status(400).json({ 
                error: "Şifre en az 6 karakter olmalıdır" 
            });
        }

        // Cüzdan adresi zaten kayıtlı mı kontrol et
        const existingUser = users.find(u => u.walletAddress.toLowerCase() === walletAddress.toLowerCase());
        if (existingUser) {
            return res.status(400).json({ 
                error: "Bu cüzdan adresi zaten kayıtlı" 
            });
        }

        // Email kontrolü
        const existingEmail = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (existingEmail) {
            return res.status(400).json({ 
                error: "Bu email adresi zaten kayıtlı" 
            });
        }

        // Yeni kullanıcı oluştur
        const newUser = {
            id: Date.now().toString(),
            walletAddress: walletAddress.toLowerCase(),
            name,
            email: email.toLowerCase(),
            phone: phone || null,
            company: company || null,
            password: hashPassword(password), // Şifreyi hash'le
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString()
        };

        users.push(newUser);

        res.status(201).json({
            success: true,
            message: "Kayıt başarılı",
            user: {
                id: newUser.id,
                walletAddress: newUser.walletAddress,
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone,
                company: newUser.company
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Kullanıcı Giriş Endpoint'i
app.post("/api/auth/login", async (req, res) => {
    try {
        const { walletAddress, password } = req.body;

        if (!walletAddress || !password) {
            return res.status(400).json({ 
                error: "Cüzdan adresi ve şifre gerekli" 
            });
        }

        // Kullanıcıyı bul
        const user = users.find(u => u.walletAddress.toLowerCase() === walletAddress.toLowerCase());

        if (!user) {
            return res.status(404).json({ 
                error: "Bu cüzdan adresi ile kayıtlı kullanıcı bulunamadı. Lütfen önce kayıt olun." 
            });
        }

        // Şifre kontrolü
        if (!comparePassword(password, user.password)) {
            return res.status(401).json({ 
                error: "Şifre hatalı" 
            });
        }

        // Son giriş zamanını güncelle
        user.lastLogin = new Date().toISOString();

        res.json({
            success: true,
            message: "Giriş başarılı",
            user: {
                id: user.id,
                walletAddress: user.walletAddress,
                name: user.name,
                email: user.email,
                phone: user.phone,
                company: user.company,
                createdAt: user.createdAt,
                lastLogin: user.lastLogin
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Kullanıcı Bilgilerini Getir
app.get("/api/auth/user/:walletAddress", (req, res) => {
    try {
        const { walletAddress } = req.params;
        const user = users.find(u => u.walletAddress.toLowerCase() === walletAddress.toLowerCase());

        if (!user) {
            return res.status(404).json({ error: "Kullanıcı bulunamadı" });
        }

        res.json({
            success: true,
            user: {
                id: user.id,
                walletAddress: user.walletAddress,
                name: user.name,
                email: user.email,
                phone: user.phone,
                company: user.company,
                createdAt: user.createdAt,
                lastLogin: user.lastLogin
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/create-account", async (req, res) => {
    const pair = StellarSdk.Keypair.random();
    res.json({
        public: pair.publicKey(),
        secret: pair.secret()
    });
});

app.post("/send", async (req, res) => {
    try {
        const { senderSecret, receiver, amount } = req.body;

        const source = StellarSdk.Keypair.fromSecret(senderSecret);
        const account = await server.loadAccount(source.publicKey());

        const tx = new StellarSdk.TransactionBuilder(account, {
            fee: StellarSdk.BASE_FEE,
            networkPassphrase: StellarSdk.Networks.TESTNET
        })
        .addOperation(StellarSdk.Operation.payment({
            destination: receiver,
            asset: StellarSdk.Asset.native(),
            amount: amount
        }))
        .setTimeout(30)
        .build();

        tx.sign(source);
        const result = await server.submitTransaction(tx);

        res.json(result);
    } catch (e) {
        res.json({ error: e.message });
    }
});

app.listen(3001, () => console.log("Backend çalışıyor: http://localhost:3001"));