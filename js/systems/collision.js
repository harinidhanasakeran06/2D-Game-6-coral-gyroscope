// Simple circle overlap helper for future sprite/object collision additions.
export function circlesOverlap(a,b){const dx=a.x-b.x,dy=a.y-b.y;return dx*dx+dy*dy<=(a.radius+b.radius)**2;}
export function pointInRect(point,rect){return point.x>=rect.x&&point.x<=rect.x+rect.width&&point.y>=rect.y&&point.y<=rect.y+rect.height;}
