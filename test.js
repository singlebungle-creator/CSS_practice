const express=require('express');
const path=require('path');

const app=express();
const port=5900;

app.use(express.static('index.html'));

app.get('/', (req, res) => {
	const filePath=path.join(__dirname, 'index.html');
	res.sendFile(filePath);
});

app.get('/:file', (req, res) => {
	const filePath=path.join(__dirname, `${req.params.file}`);
	res.sendFile(filePath);
});
app.listen(port, () => {
	console.log(`Example app listening on port ${port}`);
});
