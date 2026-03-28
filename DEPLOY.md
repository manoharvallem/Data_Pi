# DataPi – Deployment Guide

## Local Development (Docker Compose)
```bash
docker-compose up --build
```
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/docs

---

## GKE Deployment

### 1. Set variables
```bash
export PROJECT_ID=peppy-hexagon-491619-h7
export REGION=asia-south1
export CLUSTER=datapi-cluster
```

### 2. Create GKE cluster
```bash
gcloud container clusters create $CLUSTER \
  --region $REGION \
  --num-nodes 2 \
  --machine-type e2-medium
```

### 3. Create Artifact Registry repo
```bash
gcloud artifacts repositories create datapi \
  --repository-format=docker \
  --location=$REGION
```

### 4. Build & push images
```bash
gcloud auth configure-docker $REGION-docker.pkg.dev

docker build -t $REGION-docker.pkg.dev/$PROJECT_ID/datapi/backend:latest ./backend
docker push $REGION-docker.pkg.dev/$PROJECT_ID/datapi/backend:latest

docker build -t $REGION-docker.pkg.dev/$PROJECT_ID/datapi/frontend:latest ./frontend
docker push $REGION-docker.pkg.dev/$PROJECT_ID/datapi/frontend:latest
```

### 5. Update image paths in k8s manifests
Replace `REGION` and `PROJECT_ID` in:
- k8s/backend/deployment.yaml
- k8s/frontend/deployment.yaml

### 6. Reserve a static IP
```bash
gcloud compute addresses create datapi-ip --global
```

### 7. Deploy to GKE
```bash
gcloud container clusters get-credentials $CLUSTER --region $REGION

kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/postgres/
kubectl apply -f k8s/backend/
kubectl apply -f k8s/frontend/
kubectl apply -f k8s/ingress.yaml
```

### 8. Get the external IP
```bash
kubectl get ingress datapi-ingress -n datapi
```
Wait 2-3 minutes for GKE to provision the load balancer.
