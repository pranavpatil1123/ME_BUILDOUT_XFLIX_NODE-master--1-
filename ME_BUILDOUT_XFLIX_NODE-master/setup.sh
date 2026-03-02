# Setup file to upload data to MongoDB 
mongo xflix --eval "db.dropDatabase()" 
mongoimport -d xflix -c videos --file data/export-xflix-videos.json


# chmod +x setup.sh
# ./setup.sh

# MONGODB_URL=mongodb+srv://gauravxflix:Fn2BPiFZhBR1UcbM@xflix-node.o3fih.mongodb.net/xflix?retryWrites=true&w=majority