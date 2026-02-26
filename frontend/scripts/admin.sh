#!/bin/bash
npm run start:ecs --prefix admin &

# Keep the container running
tail -f /dev/null