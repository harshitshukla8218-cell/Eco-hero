const EcoPoints = {
  points: parseInt(localStorage.getItem('ecoPoints') || '0'),
  
  getPoints() {
    return this.points;
  },
  
  addPoints(amount) {
    this.points += amount;
    this._updateUI();
    this._savePoints();
    return this.points;
  },
  
  usePoints(amount) {
    if (this.points >= amount) {
      this.points -= amount;
      this._updateUI();
      this._savePoints();
      return true;
    }
    return false;
  },
  
  _updateUI() {
    const pointsElement = document.getElementById('user-points');
    if (pointsElement) {
      pointsElement.textContent = this.points;
    }
  },
  
  _savePoints() {
    localStorage.setItem('ecoPoints', this.points.toString());
  },
  
  init() {
    this._updateUI();
  }
};

// Initialize points on page load
document.addEventListener('DOMContentLoaded', () => {
  EcoPoints.init();
});