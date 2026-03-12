class Calculator {
  constructor() {
    this.display = document.getElementById('display');
    this.currentValue = '0';
    this.previousValue = null;
    this.operation = null;
    this.shouldResetDisplay = false;
    
    this.init();
  }
  
  init() {
    document.querySelectorAll('.btn').forEach(button => {
      button.addEventListener('click', () => this.handleButtonClick(button));
    });
    
    // 键盘支持
    document.addEventListener('keydown', (e) => this.handleKeyPress(e));
  }
  
  handleButtonClick(button) {
    const value = button.dataset.value;
    const action = button.dataset.action;
    
    if (value !== undefined) {
      this.inputNumber(value);
    } else if (action) {
      this.performAction(action);
    }
    
    this.updateDisplay();
  }
  
  handleKeyPress(e) {
    const key = e.key;
    
    if (key >= '0' && key <= '9') {
      this.inputNumber(key);
    } else if (key === '.') {
      this.inputNumber('.');
    } else if (key === '+') {
      this.performAction('add');
    } else if (key === '-') {
      this.performAction('subtract');
    } else if (key === '*') {
      this.performAction('multiply');
    } else if (key === '/') {
      e.preventDefault();
      this.performAction('divide');
    } else if (key === 'Enter' || key === '=') {
      this.performAction('calculate');
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
      this.performAction('clear');
    } else if (key === '%') {
      this.performAction('percent');
    } else if (key === 'Backspace') {
      this.currentValue = this.currentValue.slice(0, -1) || '0';
    }
    
    this.updateDisplay();
  }
  
  inputNumber(num) {
    if (num === '.' && this.currentValue.includes('.')) {
      return;
    }
    
    if (this.shouldResetDisplay) {
      this.currentValue = num === '.' ? '0.' : num;
      this.shouldResetDisplay = false;
    } else {
      this.currentValue = this.currentValue === '0' && num !== '.' 
        ? num 
        : this.currentValue + num;
    }
    
    // 限制显示长度
    if (this.currentValue.replace('.', '').length > 9) {
      this.currentValue = this.currentValue.slice(0, -1);
    }
  }
  
  performAction(action) {
    switch (action) {
      case 'clear':
        this.currentValue = '0';
        this.previousValue = null;
        this.operation = null;
        this.shouldResetDisplay = false;
        break;
        
      case 'toggle':
        this.currentValue = String(parseFloat(this.currentValue) * -1);
        break;
        
      case 'percent':
        this.currentValue = String(parseFloat(this.currentValue) / 100);
        break;
        
      case 'add':
      case 'subtract':
      case 'multiply':
      case 'divide':
        if (this.operation && !this.shouldResetDisplay) {
          this.calculate();
        }
        this.previousValue = this.currentValue;
        this.operation = action;
        this.shouldResetDisplay = true;
        break;
        
      case 'calculate':
        if (this.operation) {
          this.calculate();
          this.operation = null;
          this.previousValue = null;
        }
        break;
    }
  }
  
  calculate() {
    if (!this.previousValue || !this.operation) return;
    
    const prev = parseFloat(this.previousValue);
    const current = parseFloat(this.currentValue);
    let result;
    
    switch (this.operation) {
      case 'add':
        result = prev + current;
        break;
      case 'subtract':
        result = prev - current;
        break;
      case 'multiply':
        result = prev * current;
        break;
      case 'divide':
        result = current !== 0 ? prev / current : 'Error';
        break;
    }
    
    this.currentValue = String(result);
    this.shouldResetDisplay = true;
  }
  
  updateDisplay() {
    // 格式化显示
    let displayValue = this.currentValue;
    
    if (displayValue === 'Error') {
      this.display.textContent = 'Error';
      return;
    }
    
    const num = parseFloat(displayValue);
    if (!isNaN(num)) {
      // 科学计数法处理大数
      if (Math.abs(num) >= 1e9 || (Math.abs(num) < 1e-8 && num !== 0)) {
        displayValue = num.toExponential(4);
      } else {
        // 添加千位分隔符
        const parts = displayValue.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        displayValue = parts.join('.');
      }
    }
    
    // 动态调整字体大小
    const length = displayValue.length;
    if (length > 9) {
      this.display.style.fontSize = '36px';
    } else if (length > 7) {
      this.display.style.fontSize = '48px';
    } else {
      this.display.style.fontSize = '64px';
    }
    
    this.display.textContent = displayValue;
  }
}

// 初始化计算器
new Calculator();
