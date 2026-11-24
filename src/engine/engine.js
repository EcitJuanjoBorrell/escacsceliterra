export {
  Engine, CLASSICAL_MODE, legalMoves, applyMove, isCheck, gameStatus, zobrist, evalConfig
} from '../core/rules.js';
export { bookInfo, bookMove, isBookEnabled, loadBook, setBookEnabled } from './book.js';
