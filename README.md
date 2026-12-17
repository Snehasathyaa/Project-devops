# Portfolio Website Deployment and Monitoring using AWS, Docker, Prometheus & Grafana

## 📌 Project Overview

This project demonstrates the deployment and monitoring of a portfolio website using AWS EC2, Docker, Prometheus, and Grafana.

Two separate AWS EC2 Ubuntu instances are used:
- **Application Server:** Hosts the portfolio application and Docker environment.
- **Monitoring Server:** Runs Prometheus and Grafana to monitor the application server.

The objective is to containerize the portfolio application using Docker and monitor server performance through Prometheus and Grafana dashboards.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| AWS EC2 | Cloud infrastructure |
| Ubuntu | Operating system |
| Docker | Application containerization |
| Docker Hub | Container image registry |
| Prometheus | Metrics collection and monitoring |
| Grafana | Monitoring dashboards |
| Node Exporter | Linux server metrics |
| Git & GitHub | Version control |

## 🏗️ Project Architecture

```text
                  Internet
                     |
             AWS EC2 Instances
                     |
          +----------+----------+
          |                     |
   Application Server     Monitoring Server
      Ubuntu EC2              Ubuntu EC2
          |                     |
       Docker              Prometheus
          |                     |
   Portfolio Website       Grafana
          |                     |
   Node Exporter --------> Metrics Collection
                                |
                         Grafana Dashboard
```

## ☁️ AWS EC2 Configuration

This project uses two Ubuntu EC2 instances.

### 1. Application Server

- Operating System: Ubuntu
- Private IP: `172.31.3.88`
- Purpose: Docker installation and portfolio application deployment.

### 2. Monitoring Server

- Operating System: Ubuntu
- Private IP: `172.31.12.55`
- Purpose: Prometheus and Grafana installation.

## 🐳 Phase 1: Docker Installation on Application Server

### Step 1: Update Ubuntu packages

```bash
sudo apt update
```

### Step 2: Install prerequisites

```bash
sudo apt install ca-certificates curl
```

### Step 3: Add Docker GPG key

```bash
sudo install -m 0755 -d /etc/apt/keyrings

sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc

sudo chmod a+r /etc/apt/keyrings/docker.asc
```

### Step 4: Configure Docker repository

```bash
sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
```

### Step 5: Install Docker Engine

```bash
sudo apt update

sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

### Step 6: Verify Docker installation

```bash
sudo systemctl status docker

docker ps
```

### Step 7: Configure Docker permissions

```bash
sudo usermod -aG docker ubuntu

newgrp docker
```

## 📊 Phase 2: Prometheus Installation on Monitoring Server

### Step 1: Update Ubuntu

```bash
sudo apt update
```

### Step 2: Install Prometheus

```bash
sudo apt install prometheus
```

### Step 3: Configure Prometheus

Navigate to the Prometheus configuration directory:

```bash
cd /etc/prometheus/
```

Edit the configuration file:

```bash
sudo vim prometheus.yml
```

Add the application server as a scrape target after installing Node Exporter on it:

```yaml
scrape_configs:
  - job_name: 'application-server'
    static_configs:
      - targets: ['172.31.3.88:9100']
```

### Step 4: Restart Prometheus

```bash
sudo systemctl restart prometheus

sudo systemctl status prometheus
```

Prometheus normally runs on:

```text
http://MONITORING_SERVER_PUBLIC_IP:9090
```

## 📈 Phase 3: Grafana Installation on Monitoring Server

### Step 1: Install required packages

```bash
sudo apt-get install -y apt-transport-https wget gnupg
```

### Step 2: Add Grafana GPG key

```bash
sudo mkdir -p /etc/apt/keyrings

sudo wget -O /etc/apt/keyrings/grafana.asc https://apt.grafana.com/gpg-full.key

sudo chmod 644 /etc/apt/keyrings/grafana.asc
```

### Step 3: Add Grafana repository

```bash
echo "deb [signed-by=/etc/apt/keyrings/grafana.asc] https://apt.grafana.com stable main" | sudo tee -a /etc/apt/sources.list.d/grafana.list
```

### Step 4: Install Grafana

```bash
sudo apt-get update

sudo apt-get install grafana
```

### Step 5: Start and enable Grafana

```bash
sudo systemctl enable --now grafana-server

sudo systemctl status grafana-server
```

Grafana normally runs on:

```text
http://MONITORING_SERVER_PUBLIC_IP:3000
```

## 🔍 Phase 4: Monitoring Configuration

Node Exporter must be installed and running on the application server to expose Linux system metrics.

Prometheus collects metrics from Node Exporter using port `9100`.

Grafana uses Prometheus as its data source to display:

- CPU utilization
- Memory usage
- Disk utilization
- Network traffic
- System performance

## 🔐 AWS Security Group Configuration

| Server | Port | Purpose |
|---|---:|---|
| Application Server | 22 | SSH |
| Application Server | 8000 | Dockerized portfolio website |
| Application Server | 9100 | Node Exporter |
| Monitoring Server | 22 | SSH |
| Monitoring Server | 9090 | Prometheus |
| Monitoring Server | 3000 | Grafana |

**Security:** Restrict SSH and monitoring dashboard access to trusted IP addresses. Allow port 9100 only from the monitoring server security group.

## 📂 GitHub Repository Structure

```text
Project-devops/
│
├── index.html
├── style.css
├── script.js
├── Dockerfile
└── README.md
```

## 🔄 Project Workflow

1. Create two Ubuntu EC2 instances on AWS.
2. Configure the application server.
3. Install Docker Engine.
4. Clone the portfolio GitHub repository.
5. Create a Docker image using the Dockerfile.
6. Push the image to Docker Hub.
7. Run the portfolio application inside a Docker container.
8. Create the monitoring server.
9. Install Prometheus and Grafana.
10. Install Node Exporter on the application server.
11. Configure Prometheus to scrape application-server metrics.
12. Connect Prometheus to Grafana.
13. Create a monitoring dashboard.
14. Monitor server performance.

## 🎯 Project Objectives

- Deploy a portfolio website on AWS EC2.
- Understand Docker installation and containerization.
- Build and publish Docker images.
- Implement server monitoring using Prometheus.
- Visualize server metrics using Grafana.
- Understand communication between multiple EC2 instances.
- Practice real-world DevOps deployment workflows.

## 🚀 Future Improvements

- Automate deployment using Jenkins.
- Implement CI/CD pipelines.
- Configure Prometheus alerting.
- Add application health monitoring.
- Use Docker Compose for easier service management.
- Configure HTTPS and domain integration.

## 👩‍💻 Author

**Sneha Sathya**

GitHub: [Snehasathyaa](https://github.com/Snehasathyaa)

Project Repository: [Project-devops](https://github.com/Snehasathyaa/Project-devops.git)

---

⭐ If you find this project useful, feel free to explore the repository!
