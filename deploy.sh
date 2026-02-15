#!/bin/bash

# 进入你的项目目录
cd C:/Users/Administrator/Desktop/jewelry-ai-erp

# 强制重置本地修改（可选，防止冲突）
# git fetch --all
# git reset --hard origin/main

# 拉取最新代码
git pull origin main

# 如果是 Node 项目，可能还需要重启服务
# npm install
# pm2 restart my-app

echo "部署完成于 $(date)"