const express = require('express');
const { exec } = require('child_process');
const app = express();

app.use(express.json());

app.post('/webhook', (req, res) => {
    // 1. 获取事件类型
    const event = req.headers['x-github-event'];

    if (event === 'push') {
        console.log('检测到 Push 事件，开始同步代码...');

        // 2. 执行本地脚本
        exec('sh ./deploy.sh', (error, stdout, stderr) => {
            if (error) {
                console.error(`执行错误: ${error}`);
                return;
            }
            console.log(`脚本输出: ${stdout}`);
        });
    }

    res.status(200).send('Success');
});

app.listen(3000, () => console.log('服务已启动，监听端口 3000'));