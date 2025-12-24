// Environment - Ground, boundaries, decorations
import { engine, Transform, MeshRenderer, Material } from '@dcl/sdk/ecs'
import { Vector3, Color4 } from '@dcl/sdk/math'

export function createEnvironment() {
  // Environment creation disabled - using Creator Hub scene instead
  // createGround()
  // createBoundaryWalls()
  console.log('Environment creation skipped - using Creator Hub scene')
}

function createGround() {
  const ground = engine.addEntity()
  
  Transform.create(ground, {
    position: Vector3.create(16, 0, 16),
    scale: Vector3.create(32, 0.1, 32)
  })
  
  MeshRenderer.setBox(ground)
  
  Material.setPbrMaterial(ground, {
    albedoColor: Color4.create(0.2, 0.2, 0.3, 1),
    metallic: 0.1,
    roughness: 0.9
  })
  
  return ground
}

function createBoundaryWalls() {
  // Create transparent boundary markers at the edges
  const wallHeight = 0.2
  const wallThickness = 0.2
  const sceneSize = 32
  
  // North wall
  createBoundaryWall(
    Vector3.create(16, wallHeight / 2, 0),
    Vector3.create(sceneSize, wallHeight, wallThickness)
  )
  
  // South wall
  createBoundaryWall(
    Vector3.create(16, wallHeight / 2, sceneSize),
    Vector3.create(sceneSize, wallHeight, wallThickness)
  )
  
  // East wall
  createBoundaryWall(
    Vector3.create(sceneSize, wallHeight / 2, 16),
    Vector3.create(wallThickness, wallHeight, sceneSize)
  )
  
  // West wall
  createBoundaryWall(
    Vector3.create(0, wallHeight / 2, 16),
    Vector3.create(wallThickness, wallHeight, sceneSize)
  )
}

function createBoundaryWall(position: Vector3, scale: Vector3) {
  const wall = engine.addEntity()
  
  Transform.create(wall, {
    position: position,
    scale: scale
  })
  
  MeshRenderer.setBox(wall)
  
  Material.setPbrMaterial(wall, {
    albedoColor: Color4.create(1, 0, 0, 0.3), // Semi-transparent red
    metallic: 0,
    roughness: 1,
    emissiveColor: Color4.create(1, 0, 0, 1),
    emissiveIntensity: 0.2
  })
  
  return wall
}

